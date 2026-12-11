# Az ellenőrzés állása

1.2.0 verzió, 2026. december 11.

## Mit ellenőriztünk

| Tétel | Hogyan | Eredmény |
|---|---|---|
| Mind a 70 eszköz elindul | `npm test`, jsdom-ban | hiba nélkül |
| Az eszközök alatti közös gombok | `npm test` | `NaN` és hibák nélkül |
| Naptár: 1848. május 15. (új időszámítás) = május 3. (régi időszámítás) | `npm test` | helyes |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | összevetve a „Romanian Braille” oldallal és a liblouis `ro.ctb` táblázatával | helyes, javítás után |
| A konvergenciakritériumok | összevetve az Európai Központi Bank oldalával | helyes; a szerződés kivételei nincsenek modellezve |
| Határidők: munkaszüneti napok és a halasztás az első munkanapra | összevetve a Büntetőeljárási Törvénykönyv 269. cikkének (2) és (4) bekezdésével | helyes; megelőző intézkedésekre nem vonatkozik |
| A navigáció 27 nyelven | `npm test` | minden kulcsnak van fordítása; a jiddis jobbról balra jelenik meg |
| A játék befejezhető | automata pilóta, 77 fény | nagyjából 3,5 játékperc alatt befejezve |
| Az alkalmazás első oldala, egy eszköz a gombsávval, a játék kezdőképernyője | megjelenítve megtekintve | egy javítás után látható hiba nélkül |

## Mit nem ellenőriztünk

- A többi 67 eszközt nem vetettük össze forrással. Az acél csökkentő tényezőit kerestük, de nyílt forrásban nem találtuk meg.
- Egyetlen eszközt sem ellenőrzött az a szerző, akinek a munkája ihlette.
- A díjazott munkákat nem olvastuk el.
- A hangot (a hangsorokat, a kórust, a hanggrafikont, a hang szerinti játékot) nem hallgattuk meg.
- A legtöbb képernyőt nem néztük meg megjelenítve; semmit sem próbáltunk ki valódi telefonon.
- A románon kívüli 26 nyelvre készült fordítások MI-támogatásúak, anyanyelvi beszélők nem nézték át őket. A bizalom a legalacsonyabb a romani (č/š/ž írásmóddal, nem a romániai iskolaival), a krími tatár (standard helyesírás, nem a dobrudzsai), a jiddis és a ruszin (a presovi alakokhoz közeli formák) esetében; az albán, az örmény, a macedón és a szerb nyelvnél a szakkifejezések ellenőrzést igényelnek. A „Monte Carlo” a cirill írású nyelveknél is latin betűkkel maradt.
- Az időtengely jelölései hozzávetőlegesek, és általános ismeretekből kerültek fel.

## Hogyan segíthetsz

Ha egy díjazott munka szerzője vagy egy terület szakértője vagy, nyiss egy hibajegyet a tárolóban az eszköz nevével, azzal, hogy mi a hibás, és a helyes forrással. Az így javított eszközök megkapják az „a szerző ellenőrizte” megjegyzést, névvel és dátummal.
