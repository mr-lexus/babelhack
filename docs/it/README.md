# Babel Hack · Sottotitoli per video e chiamate

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · **Italiano** · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · [Română](../ro/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack trascrive la voce dall’uscita audio del computer e mostra la traduzione in una finestra sopra le altre applicazioni.

**[Scarica](https://github.com/mr-lexus/babelhack/releases/latest)** · [Demo audio](https://mr-lexus.github.io/babelhack/it.html) · [Installazione · Windows, macOS, Linux](PLATFORMS.md) · [Sicurezza](SECURITY.md)

Nelle impostazioni ci sono 14 lingue. Il riconoscimento dipende dal modello Deepgram. L’interfaccia dell’app è attualmente in russo. Per la traduzione in tempo reale servono le tue chiavi API di Deepgram e OpenAI. I due servizi addebitano i costi separatamente. L’abbonamento a ChatGPT non include l’uso delle API.

## Primi passi

1. Installa la versione per il tuo sistema. Seleziona «Демо» per provare un esempio senza chiavi API. Fai clic su **Завершить** per chiudere la demo, anche dopo l’ultima frase.
2. In «Настройки» aggiungi le chiavi di Deepgram e OpenAI. Scegli le lingue e il dispositivo di riproduzione.
3. Fai clic su **Сохранить настройки** per salvare. Le modifiche a lingue, modelli, dispositivo e cronologia si applicano dalla sessione successiva.
4. Torna a **Живой перевод**, avvia un video e fai clic su **Начать перевод**.
5. **Пауза** sospende l’acquisizione. Le frasi già ricevute possono ancora comparire. Fai clic su **Завершить** per terminare.

![Sottotitoli per video e chiamate](../images/babelhack-demo.png)

## Uso dei sottotitoli

- Il pulsante **Окно субтитров** mostra o nasconde i sottotitoli. Puoi anche usare Ctrl+Alt+T su Windows e X11 o ⌘⌥T su macOS. Su Wayland usa il pulsante.
- Trascina la barra superiore per spostare la finestra o l’angolo inferiore destro per ridimensionarla. Nelle impostazioni, **Вернуть окно в центр** ripristina le dimensioni iniziali e centra la finestra. Su Wayland il compositore decide la posizione.
- In **Настройки** puoi cambiare il carattere dei sottotitoli, aggiungere termini al glossario e scegliere i modelli. I modelli predefiniti sono Deepgram `nova-3` e OpenAI `gpt-4.1-mini`.
- Cerca nell’originale e nella traduzione. Esporta la sessione in TXT, Markdown o JSON.
- Non compare il testo? Controlla l’indicatore audio e il volume del lettore. Verifica la lingua parlata e le chiavi API nelle impostazioni. Apri **Диагностика подключения** per vedere la latenza, le frasi in coda e i pacchetti audio persi.

**Cosa sente Babel Hack?** Tutto l’audio dell’uscita selezionata, incluse le notifiche. Non è possibile isolare una singola app. Il microfono non viene utilizzato.

**Perché il testo cambia?** La trascrizione viene affinata durante il parlato. Il ritardo dipende dalla lunghezza della frase e dalla rete. Sono possibili errori di traduzione.

**Funziona senza Internet?** La traduzione in tempo reale richiede una connessione a Deepgram e OpenAI. La demo e la cronologia salvata funzionano offline.

**Dove sono conservati i dati?** L’app non salva l’audio. La cronologia resta sul computer senza cifratura e può essere disattivata. Le chiavi sono in Credential Manager, Keychain o Secret Service.

[Area di notifica](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Segnala un errore](CONTRIBUTING.md)

## Sviluppo

- [Come contribuire](CONTRIBUTING.md) · [Architettura](ARCHITECTURE.md) · [Traduzione in tempo reale](LIVE_TRANSLATION.md)
- [Sito del progetto](WEBSITE.md) · [Pubblicare una versione](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Storia del progetto

- [Registro delle modifiche](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Test e verifiche](AUDIT.md) · [Confronto tra prodotti](COMPETITORS.md) · [Archivio sulla sincronizzazione](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
