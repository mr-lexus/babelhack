# Babel Hack · Subtitrări pentru videoclipuri și apeluri

[Русский](../ru/README.md) · [English](../en/README.md) · [Українська](../uk/README.md) · [Deutsch](../de/README.md) · [Français](../fr/README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [Nederlands](../nl/README.md) · [Polski](../pl/README.md) · **Română** · [日本語](../ja/README.md) · [한국어](../ko/README.md) · [中文](../zh/README.md)

Babel Hack transcrie vorbirea de la ieșirea audio a calculatorului și afișează traducerea într-o fereastră deasupra celorlalte aplicații.

**[Descarcă](https://github.com/mr-lexus/babelhack/releases/latest)** · [Exemplu audio](https://mr-lexus.github.io/babelhack/ro.html) · [Instalare · Windows, macOS, Linux](PLATFORMS.md) · [Securitate](SECURITY.md)

În setări sunt 14 limbi. Recunoașterea depinde de modelul Deepgram. Interfața aplicației este momentan în rusă. Traducerea în direct necesită propriile chei API pentru Deepgram și OpenAI. Serviciile facturează separat. Abonamentul ChatGPT nu acoperă costurile API.

## Primii pași

1. Instalează versiunea pentru sistemul tău. Alege „Демо” pentru un exemplu fără chei API. Apasă **Завершить** pentru a închide demonstrația, chiar și după ultima frază.
2. În „Настройки”, adaugă cheile Deepgram și OpenAI. Alege limbile și dispozitivul de redare.
3. Apasă **Сохранить настройки** pentru a salva. Schimbările de limbă, model, dispozitiv și istoric se aplică din sesiunea următoare.
4. Revino la **Живой перевод**, pornește un videoclip și apasă **Начать перевод**.
5. **Пауза** întrerupe captarea. Frazele deja primite mai pot apărea. Apasă **Завершить** pentru a încheia sesiunea.

![Subtitrări pentru videoclipuri și apeluri](../images/babelhack-demo.png)

## Folosirea subtitrărilor

- Butonul **Окно субтитров** afișează sau ascunde subtitrările. Poți folosi și Ctrl+Alt+T pe Windows și X11 sau ⌘⌥T pe macOS. Pe Wayland folosește butonul.
- Trage de bara de sus pentru a muta fereastra sau de colțul din dreapta jos pentru a o redimensiona. În setări, **Вернуть окно в центр** restabilește dimensiunea inițială și centrează fereastra. Pe Wayland, compozitorul stabilește poziția.
- În **Настройки** poți ajusta fontul subtitrărilor, adăuga termeni în glosar și alege modelele. Modelele implicite sunt Deepgram `nova-3` și OpenAI `gpt-4.1-mini`.
- Caută în original și în traducere. Exportă sesiunea în TXT, Markdown sau JSON.
- Nu apare textul? Verifică indicatorul audio și volumul playerului. În setări, verifică limba vorbită și cheile API. Deschide **Диагностика подключения** pentru a vedea latența, frazele din coadă și numărul de pachete audio pierdute.

**Ce aude Babel Hack?** Tot sunetul de la ieșirea aleasă, inclusiv notificările. Nu se poate izola o singură aplicație. Microfonul nu este folosit.

**De ce se schimbă textul?** Transcrierea se corectează în timpul vorbirii. Întârzierea depinde de lungimea frazei și de rețea. Traducerea poate conține erori.

**Funcționează fără internet?** Traducerea în direct necesită o conexiune la Deepgram și OpenAI. Exemplul și istoricul salvat sunt disponibile offline.

**Unde sunt stocate datele mele?** Aplicația nu salvează sunetul. Istoricul este stocat local, fără criptare. Poți dezactiva salvarea. Cheile sunt în Credential Manager, Keychain sau Secret Service.

[Zona de notificare](TRAY.md) · [Forum · Q&A](https://github.com/mr-lexus/babelhack/discussions/categories/q-a) · [Raportează o eroare](CONTRIBUTING.md)

## Dezvoltare

- [Cum poți contribui](CONTRIBUTING.md) · [Arhitectură](ARCHITECTURE.md) · [Traducere în timp real](LIVE_TRANSLATION.md)
- [Site-ul proiectului](WEBSITE.md) · [Publicarea unei versiuni](RELEASING.md) · [GitHub Actions](https://github.com/mr-lexus/babelhack/actions/workflows/desktop.yml)

## Istoricul proiectului

- [Jurnalul modificărilor](CHANGELOG.md) · [0.8.0](releases/0.8.0.md) · [0.7.0](releases/0.7.0.md)
- [Teste și audituri](AUDIT.md) · [Comparație între produse](COMPETITORS.md) · [Arhiva de sincronizare](legacy/README.md)

[Apache License 2.0](../../LICENSE) · [NOTICE](../../NOTICE) · [Babel Hack](../../README.md)
