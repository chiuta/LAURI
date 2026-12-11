# LAURI

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 1.2.0 · **Ultima actualizare:** 2026-12-11

**Stare:** prima versiune publică; uneltele nu au fost revăzute de specialiști · **Offline:** complet (fiecare aplicație este un singur fișier HTML și merge din `file://`)

**Live:** [prezentare](https://chiuta.github.io/LAURI/) · [unelte](https://chiuta.github.io/LAURI/app/) · [joc](https://chiuta.github.io/LAURI/univers/)

**Premiile Academiei Române pentru 2024, făcute unelte. Și un univers.**

77 de lucrări premiate, 70 de unelte interactive pe cinci niveluri și un joc în care fiecare lucrare adaugă un strat universului. Două aplicații într-un singur fișier fiecare, offline, fără cont.

Navigarea și numele uneltelor: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Conținutul uneltelor (câmpuri, rezultate, explicații) și jocul: **în toate cele 27 de limbi**; doar textele calculate în timp ce folosești o unealtă (numerele din interiorul propozițiilor) rămân **în română**.

## Ce cuprinde

- **LAURI (`app/`)**: catalogul celor 77 de lucrări, cu căutare și filtre pe secții, și 70 de unelte ordonate de la conversii la simulări și învățare prin întărire.
- **Sub fiecare unealtă**: foaie de calcul cu un cod din care calculul se reface, căutare inversă, incertitudine Monte Carlo, sensibilitate („ce contează”), valabilitate, jurnal, capsule de prognoză, grafice ca sunet sau braille.
- **Între unelte**: cinci misiuni, un raft de valori, fire vii care se recalculează de-a lungul unui lanț și un atelier în care îți definești propria unealtă dintr-o formulă.
- **Decizie în grup**: SAW, TOPSIS, VIKOR și COPRAS față în față, harta dezacordului dintre membri și proba oarbă a metodelor.
- **Universul laurilor (`univers/`)**: un zbor contemplativ prin 14 straturi; fiecare lucrare culeasă adaugă stele, o planetă, viață, orașe, aurore. Un „cod de univers” din unelte schimbă constantele jocului. Mod experimental de joc după sunet.

## Limite declarate

- Uneltele sunt modele didactice simplificate, inspirate de tema sau de genul fiecărei lucrări. Nu reproduc lucrările, care nu au fost citite.
- Doar 3 unelte din 70 au fost comparate cu o sursă (criteriile de convergență, termenele procedurale, braille-ul românesc); niciuna nu a fost verificată de autorul lucrării. Fiecare unealtă își arată treapta de încredere.
- Unealta braille scria greșit ă, â și ț în versiunile de lucru; a fost corectată după două surse înainte de 1.0.0.
- Testat prin deschiderea automată a fiecărei unelte și printr-un pilot automat al jocului; doar câteva ecrane au fost văzute randate, iar sunetul nu a fost ascultat.
- Nu este consultanță medicală, juridică, financiară sau inginerească.

## Folosire

Deschide `index.html` (prezentarea), `app/index.html` (uneltele) sau `univers/index.html` (jocul) în orice browser modern. Nu se instalează nimic și nu se trimite nimic nicăieri; valorile rămân în stocarea locală a browserului.

## Testare

`npm install && npm test` deschide fiecare unealtă în jsdom și verifică câteva rezultate cunoscute (Node 24 sau mai nou).

## Documentație

[Ghid de folosire](docs/GHID.md) · [Lista uneltelor și a lucrărilor](docs/UNELTE.md) · [Starea verificării](docs/VERIFICARE.md) · [Istoric](CHANGELOG.md).

## Sursa listei

Comunicatul Academiei Române privind premiile pentru anul 2024, decernate pe 9 și 10 decembrie 2026. Premiile marcate „Nu se acordă” lipsesc.

## Licență

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
