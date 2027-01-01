# Babel Hack · Subtitrări pentru videoclipuri și apeluri

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · **Română** · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack transcrie vorbirea de la ieșirea audio a calculatorului și afișează traducerea într-o fereastră deasupra celorlalte aplicații.

**[Descarcă](https://github.com/mr-lexus/babelhack/releases/latest)** · [Exemplu audio](https://mr-lexus.github.io/babelhack/ro.html) · [Instalare · Windows, macOS, Linux](PLATFORMS.md) · [Securitate](SECURITY.md)

Ai la dispoziție 14 limbi pentru recunoașterea vorbirii și traducere. Perechile disponibile depind de modelele alese.

Deschide **Setări → Limba interfeței** și alege una dintre cele 14 limbi. Aplicația păstrează opțiunea după repornire, fără să schimbe limbile de recunoaștere și traducere.

> Dacă interfața este în rusă · **Настройки → Язык интерфейса → Română → Сохранить настройки**

## Primii pași

1. Instalează versiunea pentru sistemul tău. Alege „Demo” pentru un exemplu fără chei API. Apasă **Încheie** pentru a închide demonstrația, chiar și după ultima frază.
2. Deschide **Setări** și alege limbile și ieșirea audio. Alege un profil pentru **Recunoașterea vorbirii** și altul pentru **Traducerea textului**.
3. Apasă **Salvează setările** pentru a salva. Schimbările privind limbile de recunoaștere și traducere, modelul, dispozitivul și istoricul se aplică din sesiunea următoare.
4. Revino la **Traducere în direct**, pornește un videoclip și apasă **Pornește traducerea**.
5. **Pauză** întrerupe captarea. Frazele deja primite mai pot apărea. Apasă **Încheie** pentru a încheia sesiunea.

![Subtitrări pentru videoclipuri și apeluri](../images/babelhack-demo.png)

## Conexiuni

Alege un șablon din **+ Adaugă**. Pentru un serviciu cloud, deschide **Opțiuni** și introdu adresa URL completă a metodei, modelul și cheia API proprie (BYOK). Pentru un server fără autentificare, alege **Fără cheie**. Testează fiecare profil cu **Verifică**. Furnizorul poate taxa testul.

Pentru a porni modelele locale din aplicație, instalează [Babel Hack Engines](PLATFORMS.md#babel-hack-engines). Adaugă **Whisper pe computer** și **Traducere pe computer**. Descarcă modelele sau alege **Fișier propriu** (Whisper GGML pentru vorbire și GGUF pentru text). Pe CPU pot apărea întârzieri. GPU necesită o versiune compatibilă.

Motorul de recunoaștere primește sunetul. În modul hibrid cu recunoaștere locală, traducătorul din cloud primește textul, contextul și glosarul. Verifică ambele destinații. Cheia este asociată profilului, adresei, protocolului și metodei de autentificare. Și un server local poate transmite date mai departe.

## Folosirea subtitrărilor

- Butonul **Fereastra de subtitrări** afișează sau ascunde subtitrările. Poți folosi și Ctrl+Alt+T pe Windows și X11 sau ⌘⌥T pe macOS. Pe Wayland folosește butonul.
- Trage de bara de sus pentru a muta fereastra sau de colțul din dreapta jos pentru a o redimensiona. În setări, **Recentrează fereastra** restabilește dimensiunea inițială și centrează fereastra. Pe Wayland, compozitorul stabilește poziția.
- În **Setări** poți ajusta fontul subtitrărilor, adăuga termeni în glosar și alege modelele. Modelele implicite sunt Deepgram `nova-3` și OpenAI `gpt-4.1-mini`.
- Caută în original și în traducere. Exportă sesiunea în TXT, Markdown sau JSON.
- Nu apare textul? Verifică indicatorul audio și volumul playerului. În setări, verifică limba vorbită și ambele profiluri. Deschide **Diagnosticarea conexiunii** pentru a vedea latența, frazele din coadă și numărul de pachete audio pierdute.

**Ce aude Babel Hack?** Tot sunetul de la ieșirea aleasă, inclusiv notificările. Nu se poate izola o singură aplicație. Microfonul nu este folosit.

**De ce se schimbă textul?** Transcrierea se corectează în timpul vorbirii. Întârzierea depinde de lungimea frazei și de rețea. Traducerea poate conține erori.

**Funcționează fără internet?** Da, dacă ambele modele și motoare sunt instalate local și serverele folosite pot funcționa fără cloud. Exemplul și istoricul sunt disponibile și offline.

**Unde sunt stocate datele mele?** Aplicația nu salvează sunetul. Istoricul este stocat local, fără criptare. Poți dezactiva salvarea. Cheile sunt în Credential Manager, Keychain sau Secret Service.

[Zona de notificare](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Raportează o eroare](CONTRIBUTING.md)

## Dezvoltare

- [Cum poți contribui](CONTRIBUTING.md) · [Arhitectură](ARCHITECTURE.md) · [Traducere în timp real](LIVE_TRANSLATION.md)
- [Site-ul proiectului](WEBSITE.md) · [Publicarea unei versiuni](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Istoricul proiectului

- [Jurnalul modificărilor](CHANGELOG.md) · [0.9.0](releases/0.9.0.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Teste și audituri](AUDIT.md) · [Comparație între produse](COMPETITORS.md) · [Arhiva de sincronizare](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
