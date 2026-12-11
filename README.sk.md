# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 1.2.0 · **Posledná aktualizácia:** 2026-12-11

**Stav:** prvé verejné vydanie; nástroje neposúdili odborníci · **Offline:** úplne (každá aplikácia je jeden súbor HTML a funguje z `file://`)

**Online:** [prezentácia](https://chiuta.github.io/LAURI/) · [nástroje](https://chiuta.github.io/LAURI/app/) · [hra](https://chiuta.github.io/LAURI/univers/)

**Ceny Rumunskej akadémie za rok 2024 premenené na nástroje. A na vesmír.**

77 ocenených diel, 70 interaktívnych nástrojov na piatich úrovniach a hra, v ktorej každé dielo pridáva vrstvu do vesmíru. Dve aplikácie v jednom súbore, offline, bez účtu.

Navigácia a názvy nástrojov: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Obsah nástrojov (polia, výsledky, vysvetlenia) a hra: **vo všetkých 27 jazykoch**; iba texty vypočítané pri používaní nástroja (čísla vo vetách) zostávajú **po rumunsky**.

## Čo je vnútri

- **LAURI (`app/`)**: katalóg všetkých 77 diel s vyhľadávaním a filtrami sekcií a 70 nástrojov zoradených od prevodov jednotiek po simulácie a posilňované učenie.
- **Pod každým nástrojom**: výpočtový list s reprodukovateľným kódom, spätné riešenie, neistota metódou Monte Carlo, citlivosť („na čom záleží"), kontrola platnosti, denník, kapsuly predpovedí, grafy ako zvuk alebo braille.
- **Medzi nástrojmi**: päť misií, polica hodnôt, živé odkazy, ktoré sa prepočítavajú pozdĺž reťazca, a dielňa, kde si podľa vzorca definujete vlastný nástroj.
- **Skupinové rozhodovanie**: SAW, TOPSIS, VIKOR a COPRAS vedľa seba, mapa nezhôd medzi členmi a slepý test metód.
- **Universul laurilor (`univers/`)**: kontemplatívny let cez 14 vrstiev; každé zozbierané dielo pridá hviezdy, planétu, život, mestá, polárne žiary. „Kód vesmíru" z nástrojov mení konštanty hry. Experimentálny režim hry podľa zvuku.

## Úprimné obmedzenia

- Nástroje sú zjednodušené výučbové modely inšpirované témou alebo žánrom každého diela. Diela nereprodukujú, pretože neboli prečítané.
- Iba 3 zo 70 nástrojov boli porovnané so zdrojom (kritériá konvergencie, procedurálne lehoty, rumunský braille); žiadny neoveril autor diela. Každý nástroj uvádza svoju úroveň dôvery.
- Nástroj pre braille v predbežných zostaveniach nesprávne zapisoval ă, â a ț; opravené podľa dvoch zdrojov pred verziou 1.0.0.
- Testované automatickým otvorením každého nástroja a autopilotom v hre; vizuálne sa skontrolovalo len niekoľko obrazoviek a zvuk sa nepočúval.
- Nejde o lekársku, právnu, finančnú ani inžiniersku radu.

## Použitie

Otvorte `index.html` (prezentácia), `app/index.html` (nástroje) alebo `univers/index.html` (hra) v ľubovoľnom modernom prehliadači. Nič sa neinštaluje a nič sa nikam neodosiela; hodnoty zostávajú v lokálnom úložisku prehliadača.

## Test

`npm install && npm test` otvorí každý nástroj v jsdom a overí niekoľko známych výsledkov (Node 24 alebo novší).

## Dokumentácia

[Používateľská príručka](docs/i18n/sk/GHID.md) · [Zoznam nástrojov a ich diel](docs/UNELTE.md) · [Stav overenia](docs/i18n/sk/VERIFICARE.md) · [Zoznam zmien](CHANGELOG.md) (po rumunsky).

## Zdroj zoznamu

Oznam Rumunskej akadémie o cenách za rok 2024, udelených 9. a 10. decembra 2026. Ceny označené ako „neudelená" sú vynechané.

## Licencia

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
