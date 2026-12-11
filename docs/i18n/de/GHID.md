# Bedienungsanleitung

LAURI hat drei Seiten: die Vorstellung (`index.html`), die Werkzeuge (`app/index.html`) und das Spiel (`univers/index.html`). Alle funktionieren ohne Internet, direkt aus der Datei.

## Die Werkzeuge

1. **Wähle ein Werkzeug** aus dem Raster mit fünf Stufen, von Umrechnungen bis zu Simulationen. Unter dem Namen siehst du die Stufe und den Vertrauensgrad: „mit der Quelle verglichen“ oder „aus allgemeinem Wissen“.
2. **Ändere die Felder.** Das Ergebnis wird sofort neu berechnet, und die Werte bleiben im Browser gespeichert. „Valori inițiale“ setzt sie zurück.
3. **Nutze die Schaltflächen unter dem Werkzeug:**

| Schaltfläche | Was sie tut |
|---|---|
| Rechenblatt | Eingaben, Ergebnis, Modellgrenzen und ein Code `L1.…`, aus dem jeder die Rechnung nachvollziehen kann |
| Rückwärts suchen | Du legst das gewünschte Ergebnis fest; das Werkzeug sucht den Wert eines Feldes |
| Unsicherheit | 400 Simulationen mit variierten Eingaben; du erhältst das 90-%-Intervall |
| Was zählt | Die Felder, geordnet danach, wie stark sie das Ergebnis bei +10 % verändern |
| Gültigkeit | Zwischen welchen Werten jedes Feldes die Formel noch ein Ergebnis liefert |
| Ins Regal legen | Speichert das Ergebnis, damit du es mit einem Tipp in ein anderes Werkzeug einsetzen kannst |
| Feld verknüpfen | Das Feld übernimmt bei jedem Öffnen das frische Ergebnis eines anderen Werkzeugs |
| Ins Journal | Trägt die Rechnung ins Journal ein, von wo sie wiederholt werden kann |
| Prognosekapsel | Versiegelt eine Prognose bis zu einem Datum und misst danach deinen Fehler |
| Diagramm anhören, Braille-Diagramm | Die erste Kurve des Diagramms als Klang oder als Braille-Punktmatrix |
| Musikmotiv | Die Ziffern des Ergebnisses, auf einer Pentatonik gespielt |

Die Rückwärtssuche, die Unsicherheit, „Was zählt“ und „Gültigkeit“ erscheinen nur bei Werkzeugen mit numerischem Ergebnis und ohne Zufallssimulation (33 von 70).

## Die Abschnitte unter den Werkzeugen

- **Missionen:** fünf Aufgaben, die mehrere Werkzeuge erfordern, mit abhakbaren Schritten.
- **Zeitachse der Tiefenzeit:** wo in der Zeit liegt, was die Arbeiten untersuchen. Die Marken sind ungefähre Angaben.
- **Dein Universum:** vier Werte werden zu einem Code `U1-…` für das Spiel; zwei Codes lassen sich kreuzen.
- **Das Siegel des Autors:** der Entwurf eines Briefes, mit dem du den Autor einer Arbeit bittest, das Werkzeug zu prüfen.
- **Die Ausgabe:** exportiert den Katalog als JSON oder lädt die Preisliste eines anderen Jahres.
- **Die lebendige Kette:** die Zeichnung der miteinander verknüpften Werkzeuge.
- **Journal und Kapseln:** die gespeicherten Rechnungen und die versiegelten Prognosen.
- **Die Werkzeugwerkstatt:** du schreibst ein neues Werkzeug aus Feldern und einer Formel.

### Die Sprache der Werkstatt

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Erlaubt sind `+ - * / ^`, Klammern, `pi`, `e` und die Funktionen `sqrt ln log exp sin cos tan abs min max round`. Alles andere wird abgelehnt. Das Werkzeug wird als Code `A1.…` weitergegeben.

### Entscheidung in der Gruppe

Im Werkzeug „Decizie“ legt jedes Mitglied seine Gewichte fest und kopiert den Code `P1.…`. Wer die Codes sammelt, fügt sie nacheinander ein und sieht das Kriterium, an dem sich die Gruppe spaltet, und ob die Uneinigkeit den Gewinner ändert.

## Das Spiel „Universul laurilor“

- Halte den Finger oder den Cursor auf einem Licht, und das Schiff steuert darauf zu; auch die Pfeiltasten funktionieren.
- Jede Schicht hat ein eigenes Fluggesetz. In der Erdschicht zeigt ein Korrelationsdiagramm die Richtung des Lichts; in der Werkzeugschicht schwingt das Schiff wie die Last eines Krans.
- „Nach Klang“ gibt das nächstgelegene Licht über Kopfhörer wieder: links–rechts nach Position, höher oder tiefer nach Höhe, immer häufiger, je näher es kommt. Der Modus ist experimentell.
- Auf dem Startbildschirm kannst du einen Universumscode aus LAURI oder eine andere Ausgabe des Katalogs einfügen.
- „Himmelskarte“ liefert deine Sternbilder als SVG zum Kopieren und Drucken.

## Deine Daten

Alles bleibt im lokalen Speicher des Browsers: Werte, Journal, Kapseln, Werkzeuge aus der Werkstatt, Spielfortschritt. Nichts wird irgendwohin gesendet. Das Löschen der Websitedaten im Browser löscht sie alle.
