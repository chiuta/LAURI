# Stand der Überprüfung

Version 1.2.0, 11. Dezember 2026.

## Was überprüft wurde

| Gegenstand | Wie | Ergebnis |
|---|---|---|
| Alle 70 Werkzeuge starten | `npm test`, in jsdom | keine Fehler |
| Die gemeinsamen Schaltflächen unter den Werkzeugen | `npm test` | kein `NaN`, keine Fehler |
| Kalender: 15. Mai 1848 (neuer Stil) = 3. Mai (alter Stil) | `npm test` | korrekt |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | verglichen mit der Seite „Romanian Braille“ und der liblouis-Tabelle `ro.ctb` | korrekt, nach Korrektur |
| Die Konvergenzkriterien | verglichen mit der Seite der Europäischen Zentralbank | korrekt; die Ausnahmen des Vertrags sind nicht modelliert |
| Fristen: dienstfreie Tage und Verlängerung auf den ersten Werktag | verglichen mit Art. 269 Abs. (2) und (4) der Strafprozessordnung | korrekt; gilt nicht für vorbeugende Maßnahmen |
| Die Navigation in 27 Sprachen | `npm test` | alle Schlüssel haben eine Übersetzung; Jiddisch wird von rechts nach links angezeigt |
| Das Spiel lässt sich beenden | Autopilot, 77 Lichter | in etwa 3,5 Spielminuten beendet |
| Die Startseite der Anwendung, ein Werkzeug mit Schaltflächenleiste, der Startbildschirm des Spiels | gerendert angesehen | nach einer Korrektur keine sichtbaren Mängel |

## Was nicht überprüft wurde

- Die übrigen 67 Werkzeuge wurden nicht mit einer Quelle verglichen. Die Abminderungsfaktoren für Stahl wurden gesucht und in keiner offenen Quelle gefunden.
- Kein Werkzeug wurde vom Autor der Arbeit geprüft, die es inspiriert hat.
- Die ausgezeichneten Arbeiten wurden nicht gelesen.
- Der Klang (die Tonleitern, der Chor, das Klangdiagramm, das Spiel nach Klang) wurde nicht angehört.
- Die meisten Bildschirme wurden nicht gerendert angesehen; nichts wurde auf einem echten Telefon ausprobiert.
- Die Übersetzungen in die 26 Sprachen außer Rumänisch sind KI-gestützt und wurden nicht von Muttersprachlern durchgesehen. Am geringsten ist das Vertrauen bei Romani (Orthografie mit č/š/ž, nicht die schulische aus Rumänien), Krimtatarisch (Standardorthografie, nicht die dobrudschanische), Jiddisch und Russinisch (Formen nahe an Prešov); bei Albanisch, Armenisch, Mazedonisch und Serbisch bedürfen die Fachbegriffe einer Prüfung. „Monte Carlo“ blieb auch in den Sprachen mit kyrillischer Schrift in lateinischen Buchstaben.
- Die Marken auf der Zeitachse sind ungefähre Angaben und stammen aus allgemeinem Wissen.

## Wie du helfen kannst

Wenn du Autor einer ausgezeichneten Arbeit oder Fachperson auf einem Gebiet bist, eröffne im Repository ein Issue mit dem Namen des Werkzeugs, dem, was falsch ist, und der richtigen Quelle. Auf diese Weise korrigierte Werkzeuge erhalten den Vermerk „vom Autor geprüft“, mit Name und Datum.
