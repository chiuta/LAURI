# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 1.2.0 · **Ostatnia aktualizacja:** 2026-12-11

**Status:** pierwsze publiczne wydanie; narzędzia nie zostały sprawdzone przez specjalistów · **Offline:** pełny (każda aplikacja to jeden plik HTML i działa z `file://`)

**Online:** [prezentacja](https://chiuta.github.io/LAURI/) · [narzędzia](https://chiuta.github.io/LAURI/app/) · [gra](https://chiuta.github.io/LAURI/univers/)

**Nagrody Akademii Rumuńskiej za rok 2024 zamienione w narzędzia. I we wszechświat.**

77 nagrodzonych dzieł, 70 interaktywnych narzędzi na pięciu poziomach oraz gra, w której każde dzieło dodaje warstwę do wszechświata. Dwie aplikacje w jednym pliku, offline, bez konta.

Nawigacja i nazwy narzędzi: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Zawartość narzędzi (pola, wyniki, objaśnienia): **we wszystkich 27 językach**; teksty obliczane podczas korzystania z narzędzia (liczby w zdaniach) oraz gra pozostają **tylko po rumuńsku**.

## Co jest w środku

- **LAURI (`app/`)**: katalog wszystkich 77 dzieł z wyszukiwarką i filtrami sekcji oraz 70 narzędzi uporządkowanych od przeliczania jednostek po symulacje i uczenie przez wzmacnianie.
- **Pod każdym narzędziem**: arkusz obliczeń z odtwarzalnym kodem, rozwiązywanie wstecz, niepewność metodą Monte Carlo, wrażliwość („co ma znaczenie"), skan ważności, dziennik, kapsuły prognoz, wykresy jako dźwięk lub brajl.
- **Między narzędziami**: pięć misji, półka wartości, żywe powiązania przeliczające się wzdłuż łańcucha oraz warsztat, w którym definiujesz własne narzędzie na podstawie wzoru.
- **Decyzja grupowa**: SAW, TOPSIS, VIKOR i COPRAS obok siebie, mapa rozbieżności między członkami oraz ślepy test metod.
- **Universul laurilor (`univers/`)**: kontemplacyjny lot przez 14 warstw; każde zebrane dzieło dodaje gwiazdy, planetę, życie, miasta, zorze. „Kod wszechświata" z narzędzi zmienia stałe gry. Eksperymentalny tryb gry na słuch.

## Uczciwe ograniczenia

- Narzędzia to uproszczone modele dydaktyczne inspirowane tematem lub gatunkiem każdego dzieła. Nie odtwarzają dzieł, które nie zostały przeczytane.
- Tylko 3 z 70 narzędzi porównano ze źródłem (kryteria zbieżności, proceduralne terminy, rumuński brajl); żadnego nie sprawdził autor dzieła. Każde narzędzie pokazuje swój poziom zaufania.
- Narzędzie brajlowskie w wersjach przedpremierowych błędnie zapisywało ă, â i ț; poprawiono je na podstawie dwóch źródeł przed wersją 1.0.0.
- Przetestowano przez automatyczne otwarcie każdego narzędzia i autopilota w grze; tylko kilka ekranów sprawdzono wizualnie, a dźwięku nie odsłuchano.
- To nie jest porada medyczna, prawna, finansowa ani inżynierska.

## Użycie

Otwórz `index.html` (prezentacja), `app/index.html` (narzędzia) lub `univers/index.html` (gra) w dowolnej nowoczesnej przeglądarce. Nic się nie instaluje i nic nie jest nigdzie wysyłane; wartości pozostają w pamięci lokalnej przeglądarki.

## Test

`npm install && npm test` otwiera każde narzędzie w jsdom i sprawdza kilka znanych wyników (Node 24 lub nowszy).

## Dokumentacja

[Podręcznik użytkownika](docs/i18n/pl/GHID.md) · [Lista narzędzi i ich dzieł](docs/UNELTE.md) · [Stan weryfikacji](docs/i18n/pl/VERIFICARE.md) · [Dziennik zmian](CHANGELOG.md) (po rumuńsku).

## Źródło listy

Ogłoszenie Akademii Rumuńskiej o nagrodach za rok 2024, przyznanych 9 i 10 grudnia 2026. Nagrody oznaczone jako „nieprzyznane" pominięto.

## Licencja

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
