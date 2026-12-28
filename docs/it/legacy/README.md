# Archivio di Interview Translator

[← Documentazione](../README.md)

Queste note riguardano il vecchio prototipo per Windows. L’[architettura di Babel Hack](../ARCHITECTURE.md) descrive il codice attuale.

## Perché i sottotitoli potevano sparire

WASAPI forniva a Deepgram audio mono a 16 kHz. Lo scheduler privilegiava l’ultima revisione. I frammenti tradotti da OpenAI passavano da Rust e Tauri alla finestra in sovrimpressione di React.

Una revisione poteva cancellare la bozza prima di `Done`. Gli eventi persi lasciavano il testo obsoleto. La riconnessione svuotava il buffer audio. Le righe venivano troncate a 300 caratteri.

## Sette modifiche previste e risultati riportati

1. Numerare i gruppi `Delta` con `seq` e verificarne il numero alla ricezione di `Done`. Gli avvisi segnalavano eventuali lacune.
2. Concedere 30 secondi per aprire il flusso di OpenAI e 10 secondi tra i frammenti.
3. Ignorare le bozze identiche in `current` e conservare le correzioni definitive.
4. Dissolvere la revisione precedente in 200 ms.
5. Raggruppare i token fino a 50 caratteri o a un ritorno a capo. Inviare il resto alla fine o allo scadere del tempo.
6. Segnalare l’arresto. Il piano prevedeva cinque secondi di attesa. Il prototipo annullava le attività dopo soli 100 ms.
7. Interrogare `get_overlay_state` ogni cinque secondi. La funzione provvisoria restituiva `None` e non poteva recuperare il testo.

Il rapporto lasciava aperti l’arresto coordinato, il ripristino dello stato e i test di carico. Oggi Babel Hack riceve istantanee dello stato con numero di versione tramite [`get_session_state`](../../../src/session-store.ts).

## Originali in russo con codice

[Analisi](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/ANALYSIS.md) · [Piano di implementazione](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_PLAN.md) · [Rapporto sui risultati](https://github.com/mr-lexus/babelhack/blob/3f03b94ff6fe6a7316a55752a17e36ce3947a8b9/docs/legacy/IMPLEMENTATION_COMPLETED.md)

---

[Русский](../../ru/legacy/README.md) · [English](../../en/legacy/README.md) · [Українська](../../uk/legacy/README.md) · [Deutsch](../../de/legacy/README.md) · [Français](../../fr/legacy/README.md) · [Español](../../es/legacy/README.md) · [Português](../../pt/legacy/README.md) · **Italiano** · [Nederlands](../../nl/legacy/README.md) · [Polski](../../pl/legacy/README.md) · [Română](../../ro/legacy/README.md) · [日本語](../../ja/legacy/README.md) · [한국어](../../ko/legacy/README.md) · [中文](../../zh/legacy/README.md)
