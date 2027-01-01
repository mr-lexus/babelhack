# Sicurezza · Babel Hack

[← Documentazione](README.md)

**[Segnalare una vulnerabilità in privato](https://github.com/mr-lexus/babelhack/security/advisories/new)**

Indica la versione, i passaggi per riprodurla e il possibile impatto. Se il modulo non è disponibile, chiedi un canale privato in [Issues](https://github.com/mr-lexus/babelhack/issues/new/choose) senza pubblicare dettagli. Mantieni riservati chiavi, profili e conversazioni. Le correzioni escono nelle nuove versioni della serie 0.x corrente.

## Cosa sente Babel Hack?

Tutto l’audio dell’uscita selezionata, incluse le notifiche. Non è possibile isolare una singola app. Il microfono non viene utilizzato.

Il riconoscitore riceve l’audio. In modalità ibrida con riconoscimento locale, il traduttore cloud riceve testo, contesto e glossario. Controlla entrambe le destinazioni. La chiave è associata al profilo, all’indirizzo, al protocollo e al metodo di autenticazione. Anche un server locale può inoltrare dati.

## Dove sono conservati i dati?

L’app non salva l’audio. La cronologia resta sul computer senza cifratura e può essere disattivata. Le chiavi sono in Credential Manager, Keychain o Secret Service. La cronologia è attiva per impostazione predefinita.

La demo EN → RU non chiama le API e non salva la cronologia. In diretta l’elaborazione dipende dai tuoi account presso i fornitori. Deseleziona **Salva la cronologia sul computer** prima di iniziare per disattivare la cronologia. Fai clic su **Salva impostazioni** per salvare. Eliminare una sessione mantiene intatti i file esportati.

## Profilo e aggiornamenti

Esci dall’area di notifica prima di aggiornare. Non avviare due versioni con lo stesso profilo. Restano validi i percorsi e lo spazio dei nomi delle chiavi di Interview Translator. Per cambiare cartella indica un percorso assoluto in `BABELHACK_DATA_DIR` o nella variabile precedente `INTERVIEW_TRANSLATOR_DATA_DIR`. Il portachiavi di sistema resta invariato.

| Sistema operativo | `config.json` · `sessions/` · `app.log` · `models/` |
| --- | --- |
| Windows | `%APPDATA%\interview-translator` |
| macOS | `~/Library/Application Support/interview-translator` |
| Linux | `$XDG_CONFIG_HOME/interview-translator` / `~/.config/interview-translator` |

[Installazione · SHA256SUMS.txt](PLATFORMS.md) · [Area di notifica](TRAY.md)

## Verifica delle dipendenze

`npm audit` · [audit-rust-dependencies.py](../../scripts/audit-rust-dependencies.py) · [GLib 0.18.5](../../src-tauri/vendor/glib/PATCHES.md) · [Test e verifiche](AUDIT.md)

---

[Русский](../ru/SECURITY.md) · [English](../en/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Français](../fr/SECURITY.md) · [Español](../es/SECURITY.md) · [Português](../pt/SECURITY.md) · **Italiano** · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Română](../ro/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [中文](../zh/SECURITY.md)
