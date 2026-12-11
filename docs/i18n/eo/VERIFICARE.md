# Stato de la kontrolo

Versio 1.2.0, la 11-a de decembro 2026.

## Kio estis kontrolita

| Afero | Kiel | Rezulto |
|---|---|---|
| Ĉiuj 70 iloj ekfunkcias | `npm test`, en jsdom | sen eraroj |
| La komunaj butonoj sub la iloj | `npm test` | sen `NaN` aŭ eraroj |
| Kalendaro: la 15-a de majo 1848 (nova stilo) = la 3-a de majo (malnova stilo) | `npm test` | ĝusta |
| Brajlo: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | komparita kun la paĝo „Romanian Braille” kaj kun la tabelo de liblouis `ro.ctb` | ĝusta, post korekto |
| Konverĝaj kriterioj | komparitaj kun la paĝo de la Eŭropa Centra Banko | ĝusta; la esceptoj de la traktato ne estas modelitaj |
| Limdatoj: liberaj tagoj kaj plilongigo ĝis la unua labortago | komparitaj kun art. 269 alin. (2) kaj (4) de la Kodo de krima proceduro | ĝusta; ne validas por antaŭzorgaj rimedoj |
| Navigado en 27 lingvoj | `npm test` | ĉiuj ŝlosiloj havas tradukon; la jida montriĝas de dekstre maldekstren |
| La ludo povas esti finita | aŭtomata piloto, 77 lumoj | finita en ĉirkaŭ 3,5 minutoj da ludo |
| La unua paĝo de la aplikaĵo, ilo kun butonbreto, la startekrano de la ludo | viditaj bildigitaj | sen videblaj difektoj post unu redakto |

## Kio ne estis kontrolita

- La ceteraj 67 iloj ne estis komparitaj kun fonto. La reduktaj faktoroj por ŝtalo estis serĉitaj kaj ne troviĝis en malferma fonto.
- Neniu ilo estis kontrolita de la aŭtoro de la verko, kiu inspiris ĝin.
- La premiitaj verkoj ne estis legitaj.
- La sono (gamoj, koruso, sona grafikaĵo, ludo laŭ sono) ne estis aŭskultita.
- Plej multaj ekranoj ne estis viditaj bildigitaj; nenio estis provita en reala telefono.
- La tradukoj en la 26 lingvoj krom la rumana estas helpataj de AI kaj ne estis reviziitaj de denaskaj parolantoj. La fido estas plej malalta por la romaa (ortografio kun č/š/ž, ne la lerneja de Rumanio), la krimea tatara (la norma ortografio, ne tiu de Dobruĝo), la jida kaj la rusina (formoj proksimaj al Prešov); por la albana, armena, makedona kaj serba la fakaj terminoj postulas kontrolon. „Monte Carlo” restis per latinaj literoj ankaŭ en la lingvoj kun cirila alfabeto.
- La ĉefpunktoj sur la tempoakso estas proksimumaj kaj metitaj el ĝeneralaj scioj.

## Kiel vi povas helpi

Se vi estas aŭtoro de premiita verko aŭ fakulo en iu fako, malfermu problemon en la deponejo kun la nomo de la ilo, kio estas malĝusta kaj la ĝusta fonto. La iloj korektitaj tiel ricevas la mencion „kontrolita de la aŭtoro”, kun nomo kaj dato.
