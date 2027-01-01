# Babel Hack · Sottotitoli per video e chiamate

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · **Italiano** · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack trascrive la voce dall’uscita audio del computer e mostra la traduzione in una finestra sopra le altre applicazioni.

**[Scarica](https://github.com/mr-lexus/babelhack/releases/latest)** · [Demo audio](https://mr-lexus.github.io/babelhack/it.html) · [Installazione · Windows, macOS, Linux](PLATFORMS.md) · [Sicurezza](SECURITY.md)

Puoi scegliere fra 14 lingue per il riconoscimento vocale e la traduzione. Le coppie disponibili dipendono dai modelli scelti.

Apri **Impostazioni → Lingua dell’interfaccia** e scegli una delle 14 lingue. La scelta rimane valida dopo il riavvio e non modifica le lingue di riconoscimento e traduzione.

> Se l’interfaccia è in russo · **Настройки → Язык интерфейса → Italiano → Сохранить настройки**

## Primi passi

1. Installa la versione per il tuo sistema. Seleziona «Demo» per provare un esempio senza chiavi API. Fai clic su **Termina** per chiudere la demo, anche dopo l’ultima frase.
2. Apri **Impostazioni** e scegli lingue e dispositivo di uscita. Seleziona un profilo per **Riconoscimento vocale** e uno per **Traduzione del testo**.
3. Fai clic su **Salva impostazioni** per salvare. Le modifiche alle lingue di riconoscimento e traduzione, ai modelli, al dispositivo e alla cronologia si applicano dalla sessione successiva.
4. Torna a **Traduzione in diretta**, avvia un video e fai clic su **Avvia traduzione**.
5. **Pausa** sospende l’acquisizione. Le frasi già ricevute possono ancora comparire. Fai clic su **Termina** per terminare.

![Sottotitoli per video e chiamate](../images/babelhack-demo.png)

## Connessioni

Scegli un modello di profilo con **+ Aggiungi**. Per un servizio cloud apri **Opzioni** e indica l’URL completo del metodo, il modello e la tua chiave API (BYOK). Per i server senza autenticazione scegli **Senza chiave**. Prova ogni profilo con **Verifica**. Il servizio potrebbe addebitare il costo della prova.

Per avviare i modelli locali dall’app, installa [Babel Hack Engines](PLATFORMS.md#babel-hack-engines). Aggiungi **Whisper sul computer** e **Traduzione sul computer**. Scarica i modelli o seleziona **File personale** (Whisper GGML per la voce, GGUF per il testo). La CPU può causare ritardi. Per usare la GPU serve una build compatibile.

Il riconoscitore riceve l’audio. In modalità ibrida con riconoscimento locale, il traduttore cloud riceve testo, contesto e glossario. Controlla entrambe le destinazioni. La chiave è associata al profilo, all’indirizzo, al protocollo e al metodo di autenticazione. Anche un server locale può inoltrare dati.

## Uso dei sottotitoli

- Il pulsante **Finestra dei sottotitoli** mostra o nasconde i sottotitoli. Puoi anche usare Ctrl+Alt+T su Windows e X11 o ⌘⌥T su macOS. Su Wayland usa il pulsante.
- Trascina la barra superiore per spostare la finestra o l’angolo inferiore destro per ridimensionarla. Nelle impostazioni, **Ricentra finestra** ripristina le dimensioni iniziali e centra la finestra. Su Wayland il compositore decide la posizione.
- In **Impostazioni** puoi cambiare il carattere dei sottotitoli, aggiungere termini al glossario e scegliere i modelli. I modelli predefiniti sono Deepgram `nova-3` e OpenAI `gpt-4.1-mini`.
- Cerca nell’originale e nella traduzione. Esporta la sessione in TXT, Markdown o JSON.
- Non compare il testo? Controlla l’indicatore audio e il volume del lettore. Verifica la lingua parlata e i due profili nelle impostazioni. Apri **Diagnostica della connessione** per vedere la latenza, le frasi in coda e i pacchetti audio persi.

**Cosa sente Babel Hack?** Tutto l’audio dell’uscita selezionata, incluse le notifiche. Non è possibile isolare una singola app. Il microfono non viene utilizzato.

**Perché il testo cambia?** La trascrizione viene affinata durante il parlato. Il ritardo dipende dalla lunghezza della frase e dalla rete. Sono possibili errori di traduzione.

**Funziona senza Internet?** Sì, dopo aver installato entrambi i modelli e i motori locali, se i server utilizzati funzionano senza cloud. Anche la demo e la cronologia funzionano offline.

**Dove sono conservati i dati?** L’app non salva l’audio. La cronologia resta sul computer senza cifratura e può essere disattivata. Le chiavi sono in Credential Manager, Keychain o Secret Service.

[Area di notifica](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Segnala un errore](CONTRIBUTING.md)

## Sviluppo

- [Come contribuire](CONTRIBUTING.md) · [Architettura](ARCHITECTURE.md) · [Traduzione in tempo reale](LIVE_TRANSLATION.md)
- [Sito del progetto](WEBSITE.md) · [Pubblicare una versione](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Storia del progetto

- [Registro delle modifiche](CHANGELOG.md) · [0.9.0](releases/0.9.0.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Test e verifiche](AUDIT.md) · [Confronto tra prodotti](COMPETITORS.md) · [Archivio sulla sincronizzazione](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
