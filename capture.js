// AudioWorklet global scope. Downmix the actual input and convert the graph's
// sample rate to little-endian 16 kHz PCM before sending 100 ms packets.
const rate = 16000
const radius = 24
const phases = 128

class Capture extends AudioWorkletProcessor {
  constructor() {
    super()
    this.ring = new Float32Array(4096)
    this.received = 0
    this.emptyBlocks = this.emptyFrames = this.quietFrames = 0
    this.channels = this.clipped = this.packets = this.missing = 0
    this.emitted = 0
    this.packet = new DataView(new ArrayBuffer(3200))
    this.used = 0
    this.done = false
    this.ratio = sampleRate / rate
    // A windowed sinc low-pass prevents frequencies above Nyquist folding
    // back into the voice band. Normalize each fractional phase for DC gain.
    const cutoff = Math.min(1, rate / sampleRate) * 0.9
    this.kernel = Array.from({ length: phases + 1 }, (_, phase) => {
      const weights = new Float32Array(2 * radius)
      let sum = 0
      for (let i = 0; i < weights.length; ++i) {
        const x = i - radius + 1 - phase / phases
        const sinc = x === 0 ? cutoff : Math.sin(Math.PI * cutoff * x) / (Math.PI * x)
        const window = 0.5 + 0.5 * Math.cos(Math.PI * x / radius)
        weights[i] = sinc * window
        sum += weights[i]
      }
      for (let i = 0; i < weights.length; ++i) weights[i] /= sum
      return weights
    })
    this.port.onmessage = event => {
      if (event.data === 'cancel') {
        this.done = true
        this.ring.fill(0)
        return
      }
      if (event.data !== 'finish' || this.done) return
      this.done = true
      this.convert(true)
      if (this.used) this.send()
      // Gecko may drop all channels at the end of a silent source even with
      // a live track. Only a short terminal run AFTER measured quiet is safe.
      // No zero padding, no joining separated utterances, no inferred words.
      if (this.emptyBlocks && (this.quietFrames < sampleRate * .055 || this.emptyFrames > sampleRate * .5)) {
        this.missing += this.emptyBlocks
      }
      this.port.postMessage({ tailFrames: this.emptyFrames, frames: this.received, emitted: this.emitted, channels: this.channels,
        packets: this.packets, clipped: this.clipped, missing: this.missing })
      this.port.postMessage('done')
      this.ring.fill(0)
    }
  }

  send() {
    const buffer = this.packet.buffer.slice(0, this.used)
    this.packets++
    this.port.postMessage(buffer, [buffer])
    this.used = 0
  }

  convert(flush) {
    const end = flush ? Math.round(this.received / this.ratio) : (this.received - radius) / this.ratio
    while (this.emitted < end) {
      const position = this.emitted * this.ratio
      const centre = Math.floor(position)
      const weights = this.kernel[Math.round((position - centre) * phases)]
      let sample = 0
      for (let i = 0; i < weights.length; ++i) {
        const index = centre + i - radius + 1
        if (index >= 0 && index < this.received) sample += this.ring[index & 4095] * weights[i]
      }
      this.packet.setInt16(this.used, Math.max(-32768, Math.min(32767, Math.round(sample * 32768))), true)
      this.used += 2
      this.emitted++
      if (this.used === this.packet.byteLength) this.send()
    }
  }

  process(inputs, outputs) {
    if (this.done) return false
    const channels = inputs[0]
    if (!channels?.length) {
      if (this.received) {
        this.emptyBlocks++
        this.emptyFrames += outputs?.[0]?.[0]?.length || 128
      }
      return true
    }
    if (this.emptyBlocks) {
      this.missing += this.emptyBlocks
      this.emptyBlocks = this.emptyFrames = 0
    }
    if (this.channels && this.channels !== channels.length) this.missing++
    this.channels = channels.length
    for (let i = 0; i < channels[0].length; i++) {
      let value = 0, quiet = true
      for (const channel of channels) {
        if (Math.abs(channel[i]) >= 0.999) this.clipped++
        if (!(Math.abs(channel[i]) <= .002)) quiet = false
        value += channel[i]
      }
      this.quietFrames = quiet ? this.quietFrames + 1 : 0
      this.ring[this.received++ & 4095] = value / channels.length
      if (this.received >= sampleRate * 115) {
        this.done = true
        this.port.postMessage('limit')
        return false
      }
      if ((this.received & 1023) === 0) this.convert(false)
    }
    // The node's output stays silent. Nothing captured is played back.
    return true
  }
}
registerProcessor('ulivo-capture', Capture)
