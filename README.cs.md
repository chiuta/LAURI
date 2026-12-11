# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 1.2.0 · **Poslední aktualizace:** 2026-12-11

**Stav:** první veřejné vydání; nástroje nebyly posouzeny odborníky · **Offline:** úplně (každá aplikace je jeden soubor HTML a funguje z `file://`)

**Online:** [prezentace](https://chiuta.github.io/LAURI/) · [nástroje](https://chiuta.github.io/LAURI/app/) · [hra](https://chiuta.github.io/LAURI/univers/)

**Ceny Rumunské akademie za rok 2024 proměněné v nástroje. A ve vesmír.**

77 oceněných děl, 70 interaktivních nástrojů na pěti úrovních a hra, v níž každé dílo přidává vrstvu do vesmíru. Dvě aplikace v jednom souboru, offline, bez účtu.

Navigace a názvy nástrojů: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Obsah nástrojů (pole, výsledky, vysvětlení) a hra: **ve všech 27 jazycích**; pouze texty počítané během používání nástroje (čísla ve větách) zůstávají **rumunsky**.

## Co je uvnitř

- **LAURI (`app/`)**: katalog všech 77 děl s vyhledáváním a filtry sekcí a 70 nástrojů seřazených od převodů jednotek po simulace a posilované učení.
- **Pod každým nástrojem**: výpočetní list s reprodukovatelným kódem, zpětné řešení, nejistota metodou Monte Carlo, citlivost („na čem záleží"), kontrola platnosti, deník, kapsle předpovědí, grafy jako zvuk nebo braille.
- **Mezi nástroji**: pět misí, police hodnot, živé odkazy, které se přepočítávají podél řetězce, a dílna, kde si podle vzorce definujete vlastní nástroj.
- **Skupinové rozhodování**: SAW, TOPSIS, VIKOR a COPRAS vedle sebe, mapa neshod mezi členy a slepý test metod.
- **Universul laurilor (`univers/`)**: kontemplativní let skrz 14 vrstev; každé nasbírané dílo přidá hvězdy, planetu, život, města, polární záře. „Kód vesmíru" z nástrojů mění konstanty hry. Experimentální režim hry podle zvuku.

## Upřímná omezení

- Nástroje jsou zjednodušené výukové modely inspirované tématem nebo žánrem každého díla. Díla nereprodukují, protože nebyla přečtena.
- Pouze 3 z 70 nástrojů byly porovnány se zdrojem (kritéria konvergence, procedurální lhůty, rumunský braille); žádný neověřil autor díla. Každý nástroj uvádí svou úroveň důvěry.
- Nástroj pro braille v předběžných sestaveních nesprávně zapisoval ă, â a ț; opraveno podle dvou zdrojů před verzí 1.0.0.
- Testováno automatickým otevřením každého nástroje a autopilotem ve hře; vizuálně bylo zkontrolováno jen několik obrazovek a zvuk nebyl poslechnut.
- Nejde o lékařskou, právní, finanční ani inženýrskou radu.

## Použití

Otevřete `index.html` (prezentace), `app/index.html` (nástroje) nebo `univers/index.html` (hra) v libovolném moderním prohlížeči. Nic se neinstaluje a nic se nikam neodesílá; hodnoty zůstávají v místním úložišti prohlížeče.

## Test

`npm install && npm test` otevře každý nástroj v jsdom a ověří několik známých výsledků (Node 24 nebo novější).

## Dokumentace

[Uživatelská příručka](docs/i18n/cs/GHID.md) · [Seznam nástrojů a jejich děl](docs/UNELTE.md) · [Stav ověření](docs/i18n/cs/VERIFICARE.md) · [Seznam změn](CHANGELOG.md) (rumunsky).

## Zdroj seznamu

Oznámení Rumunské akademie o cenách za rok 2024, udělených 9. a 10. prosince 2026. Ceny označené jako „neudělena" jsou vynechány.

## Licence

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
