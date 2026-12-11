# LAURI

**English** · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Version:** 1.2.0 · **Last updated:** 2026-12-11

**Status:** first public release; the tools have not been reviewed by specialists · **Offline:** complete (each app is one HTML file and works from `file://`)

**Live:** [presentation](https://chiuta.github.io/LAURI/) · [tools](https://chiuta.github.io/LAURI/app/) · [game](https://chiuta.github.io/LAURI/univers/)

**The Romanian Academy's 2024 prizes, turned into tools. And a universe.**

77 prize-winning works, 70 interactive tools on five levels, and a game in which every work adds a layer to the universe. Two single-file apps, offline, no account.

Navigation and tool names: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Tool contents (fields, results, explanations) and the game: **in all 27 languages**; only texts computed while you use a tool (numbers inside sentences) stay **in Romanian**.

## What is inside

- **LAURI (`app/`)**: a catalogue of all 77 works with search and section filters, and 70 tools ordered from unit conversions to simulations and reinforcement learning.
- **Under every tool**: calculation sheet with a reproducible code, backward solving, Monte Carlo uncertainty, sensitivity ("what matters"), validity scan, journal, forecast capsules, charts as sound or braille.
- **Between tools**: five missions, a shelf of values, live links that recalculate along a chain, and a workshop where you define your own tool from a formula.
- **Group decision**: SAW, TOPSIS, VIKOR and COPRAS side by side, a map of disagreement between members, and a blind test of the methods.
- **Universul laurilor (`univers/`)**: a contemplative flight through 14 strata; each collected work adds stars, a planet, life, cities, auroras. A "universe code" from the tools changes the game's constants. Experimental play-by-sound mode.

## Honest limits

- The tools are simplified teaching models inspired by the theme or genre of each work. They do not reproduce the works, which were not read.
- Only 3 of 70 tools were compared with a source (convergence criteria, procedural time limits, Romanian braille); none was checked by the author of the work. Every tool shows its trust level.
- The braille tool wrote ă, â and ț wrongly in pre-release builds; it was corrected against two sources before 1.0.0.
- Tested by opening every tool automatically and by an autopilot run of the game; only a few screens were inspected visually, and sound was not listened to.
- Not medical, legal, financial or engineering advice.

## Use

Open `index.html` (presentation), `app/index.html` (tools) or `univers/index.html` (game) in any modern browser. Nothing is installed and nothing is sent anywhere; values stay in the browser's local storage.

## Test

`npm install && npm test` opens every tool in jsdom and checks a few known results (Node 24 or newer).

## Documentation

[User guide](docs/i18n/en/GHID.md) · [List of tools and their works](docs/UNELTE.md) · [Verification status](docs/i18n/en/VERIFICARE.md) · [Changelog](CHANGELOG.md) (in Romanian).

## Source of the list

The Romanian Academy's announcement of its prizes for 2024, awarded on 9 and 10 December 2026. Prizes marked "not awarded" are left out.

## License

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
