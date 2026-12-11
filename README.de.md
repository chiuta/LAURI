# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · **Deutsch** · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Version:** 1.2.0 · **Zuletzt aktualisiert:** 2026-12-11

**Status:** erste öffentliche Version; die Werkzeuge wurden nicht von Fachleuten geprüft · **Offline:** vollständig (jede Anwendung ist eine einzige HTML-Datei und läuft von `file://`)

**Online:** [Präsentation](https://chiuta.github.io/LAURI/) · [Werkzeuge](https://chiuta.github.io/LAURI/app/) · [Spiel](https://chiuta.github.io/LAURI/univers/)

**Die Preise der Rumänischen Akademie 2024, zu Werkzeugen gemacht. Und zu einem Universum.**

77 preisgekrönte Arbeiten, 70 interaktive Werkzeuge auf fünf Stufen und ein Spiel, in dem jede Arbeit dem Universum eine Schicht hinzufügt. Zwei Anwendungen aus je einer Datei, offline, ohne Konto.

Navigation und Werkzeugnamen: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Inhalt der Werkzeuge (Felder, Ergebnisse, Erklärungen) und das Spiel: **in allen 27 Sprachen**; nur Texte, die während der Nutzung eines Werkzeugs berechnet werden (Zahlen innerhalb von Sätzen), bleiben **auf Rumänisch**.

## Inhalt

- **LAURI (`app/`)**: der Katalog der 77 Arbeiten mit Suche und Sektionsfiltern sowie 70 Werkzeuge, geordnet von Umrechnungen bis zu Simulationen und bestärkendem Lernen.
- **Unter jedem Werkzeug**: Rechenblatt mit reproduzierbarem Code, Rückwärtssuche, Monte-Carlo-Unsicherheit, Sensitivität, Gültigkeit, Journal, Prognosekapseln, Diagramme als Klang oder Braille.
- **Zwischen den Werkzeugen**: fünf Missionen, ein Regal für Werte, lebendige Verknüpfungen, die entlang einer Kette neu rechnen, und eine Werkstatt für eigene Werkzeuge aus einer Formel.
- **Entscheidung in der Gruppe**: SAW, TOPSIS, VIKOR und COPRAS nebeneinander, eine Karte der Uneinigkeit und ein Blindtest der Methoden.
- **Universul laurilor (`univers/`)**: ein kontemplativer Flug durch 14 Schichten; jede eingesammelte Arbeit fügt Sterne, einen Planeten, Leben, Städte, Polarlichter hinzu. Ein „Universumscode“ aus den Werkzeugen ändert die Konstanten des Spiels. Experimenteller Modus zum Spielen nach Gehör.

## Ehrliche Grenzen

- Die Werkzeuge sind vereinfachte Lehrmodelle, angeregt vom Thema oder der Gattung jeder Arbeit. Sie geben die Arbeiten nicht wieder; diese wurden nicht gelesen.
- Nur 3 von 70 Werkzeugen wurden mit einer Quelle verglichen (Konvergenzkriterien, Verfahrensfristen, rumänische Brailleschrift); keines wurde vom Autor der Arbeit geprüft. Jedes Werkzeug zeigt seine Vertrauensstufe.
- Das Braille-Werkzeug schrieb ă, â und ț in den Arbeitsversionen falsch; es wurde vor 1.0.0 anhand zweier Quellen korrigiert.
- Getestet durch automatisches Öffnen jedes Werkzeugs und einen Autopilot-Lauf des Spiels; nur wenige Bildschirme wurden gerendert gesehen, der Ton wurde nicht angehört.
- Keine medizinische, rechtliche, finanzielle oder ingenieurtechnische Beratung.

## Verwendung

Öffne `index.html` (Präsentation), `app/index.html` (Werkzeuge) oder `univers/index.html` (Spiel) in einem modernen Browser. Nichts wird installiert oder gesendet; die Werte bleiben im lokalen Speicher des Browsers.

## Tests

`npm install && npm test` öffnet jedes Werkzeug in jsdom und prüft einige bekannte Ergebnisse (Node 24 oder neuer).

## Dokumentation

[Anleitung](docs/i18n/de/GHID.md) · [Liste der Werkzeuge und Arbeiten](docs/UNELTE.md) · [Stand der Überprüfung](docs/i18n/de/VERIFICARE.md) · [Änderungsprotokoll](CHANGELOG.md) (auf Rumänisch).

## Quelle der Liste

Die Mitteilung der Rumänischen Akademie über ihre Preise für 2024, verliehen am 9. und 10. Dezember 2026. „Nicht vergebene“ Preise fehlen.

## Lizenz

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
