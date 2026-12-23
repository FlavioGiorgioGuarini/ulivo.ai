# Il tuo contributo · Ulivo.ai Academy

[**Entra in ufficio**](https://flaviogiorgioguarini.github.io/ulivo.ai/)

Una simulazione interattiva di Flavio Giorgio Guarini per il caso Academy Night. Questo progetto dimostrativo indipendente esplora come cambia un colloquio quando l’interlocutore ascolta le risposte.

Durante il colloquio o la trattativa con Marco Bianchi, apri **Menu** nella barra in alto. **Riprendi** mantiene la prova e il testo in bozza. **Schermata principale** e **Visita libera** chiudono la prova in corso e scartano le risposte non salvate.

## L’ulivo e la villa

All’apertura della pagina principale, Qwen3 si avvia automaticamente anche su telefoni e tablet compatibili, anche su rete mobile. Al primo accesso scarica circa 350 MB. La tanica segue il progresso del modello e raggiunge il 100% dopo l’inizializzazione di Qwen3 e la preparazione della scena. Agli accessi successivi il browser riutilizza i file locali se disponibili. La grafica parte da **Cinematic**, salvo preferenze salvate. Se il dispositivo fatica a mantenere la fluidità, il gioco può ridurre i dettagli.

Musica, voci ed effetti sono abilitati a ogni apertura. La pagina precarica la musica della tanica e prova ad avviarla subito, senza aspettare il filmato o Qwen3. Se Web Audio è sospeso, prova anche il lettore nativo del browser. Se il browser blocca entrambi, **Audio in attesa** indica che il suono partirà alla prima interazione consentita, anche scegliendo un ramo. **Disattiva audio** silenzia la visita fino alla riattivazione dall’altoparlante, dal menu della prova o dalle impostazioni. La musica si abbassa durante le battute e si ferma durante la registrazione e quando la pagina è nascosta. Il microfono si attiva solo su richiesta.

Scegli un ramo per il colloquio, la negoziazione, Olivia, la visita libera, le 12 maglie o le impostazioni grafiche e audio. **Altre opzioni** raccoglie la modalità 2D, le preferenze dell’AI, le voci e il microfono. Puoi usare anche Tab e Invio.

Nella fase a piedi del colloquio o della negoziazione, tocca la vetrata o avvicinati e premi **F**. Aspetta che l’anta scorra. Attraversa il varco con i comandi di movimento oppure scegli **Esci sul balcone**. Tocca le lanterne, le fioriere, le panchine, il cannocchiale o la ringhiera. **Rientra in ufficio** ti guida alla vetrata aperta più vicina. **E** attiva il comando di passaggio. Per chiudere la vetrata, libera prima la soglia.

## Una prova di tre minuti

1. Apri **Entra in ufficio** e raggiungi la recruiter. Puoi saltare l’introduzione o scegliere il percorso senza 3D.
2. Usa **Parla**, racconta un episodio di fantasia e termina il turno. Ascolta la registrazione e correggi la trascrizione prima di confermare. Puoi sempre scrivere.
3. Prova a descrivere un risultato di squadra. Al secondo tentativo spiega la tua scelta personale. Osserva la domanda successiva e confronta le evidenze nel Quaderno.

La pausa con Olivia è separata dalla conversazione. Nel percorso commerciale incontri Marco Bianchi, responsabile acquisti di un’impresa manifatturiera. L’esplorazione libera permette di visitare Villa Fassini, ricostruita a scopo narrativo.

## Requisiti e riservatezza

Si gioca nel browser via HTTPS. La scena richiede WebGL 2 e Qwen3 richiede WebGPU. **Entra con la guida** interrompe il download per questa sessione. Se hai disattivato l’AI nelle preferenze o Qwen3 non è disponibile, la tanica indica il caricamento della villa con la guida adattiva. Puoi riattivare l’AI in **Altre opzioni**. La guida interviene anche sulle risposte che non superano i controlli. La dicitura del turno distingue il percorso generativo da quello guidato.

La voce richiede l’autorizzazione del microfono e al primo utilizzo può richiedere altri 100–200 MB. Whisper Base trascrive nel browser. Sono disponibili voci sintetiche, clip di apertura e una sintesi di riserva con Kokoro. Su alcuni dispositivi la prima risposta richiede più tempo. Se scegli la dettatura opzionale, il browser può usare i propri servizi di riconoscimento vocale.

Il sito carica file statici da GitHub Pages e componenti dei modelli da Hugging Face e GitHub. I dati della prova vengono elaborati sul dispositivo nella modalità predefinita. Il Quaderno consente di salvare appunti nel browser. Usa esempi inventati e controlla sempre il testo. I suggerimenti servono a esercitarsi e non costituiscono una valutazione di idoneità professionale.

Questa repository pubblica contiene la versione web eseguibile. [Componenti e attribuzioni](licenses/Crediti.md).


## Dodici incontri a Villa Fassini

[Inizia la visita libera alla reception](https://flaviogiorgioguarini.github.io/ulivo.ai/#visita). Esplora il piano rialzato dell’edificio A. Per camminare usa WASD, le frecce o il joystick sullo schermo. Trascina per guardarti intorno. Quando qualcuno ti saluta, tocca la statuetta o il suo invito per giocare. Con **Torna alla visita** riprendi da dove ti eri fermato.

Per ritrovare chi hai incontrato, apri **Mappa di Villa Fassini**. Sul telefono la trovi in **Mappa e menu**. Scegli una stanza nella pianta per raggiungerla. I nomi appaiono dopo la scoperta. I saluti sono scritti e accompagnati da un gesto, salvo con il movimento ridotto.

## La formazione segreta

Dalla home tocca la foglia del logo oppure [apri le 12 maglie](https://flaviogiorgioguarini.github.io/ulivo.ai/#squadra). Scegli una maglia, leggi la consegna e prova. I giochi facoltativi sono ispirati ai ruoli della formazione. Le decisioni e i dati sono di fantasia. Il browser ricorda solo i numeri delle persone incontrate e delle maglie conquistate. I due conteggi sono indipendenti e separati dal colloquio. Per la sorpresa in 3D raggiungi la reception durante l’esplorazione libera e suona due volte il campanello.

Su Android TV con un browser compatibile prova la [modalità TV](https://flaviogiorgioguarini.github.io/ulivo.ai/?tv=1) con frecce e OK. Per Apple TV duplica lo schermo via AirPlay e usa i controlli del dispositivo di origine. Quando WebGL 2, WebGPU o il microfono non sono disponibili, usa il colloquio senza 3D, la guida e il testo.

Apri **Scopri le 12 statuette 3D** dal campo o **Vedi in 3D** da una sfida. Puoi ruotare la figura trascinandola o usando i pulsanti, passare al **Primo piano** e scegliere **Gioca**. La galleria carica un modello alla volta. Durante la visita vengono caricate solo le statuette vicine. Se il 3D è indisponibile, tutte le sfide rimangono accessibili dalle maglie.
