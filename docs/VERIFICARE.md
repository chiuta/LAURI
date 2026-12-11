# Starea verificării

Versiunea 1.2.0, 11 decembrie 2026.

## Ce a fost verificat

| Lucru | Cum | Rezultat |
|---|---|---|
| Toate cele 70 de unelte pornesc | `npm test`, în jsdom | fără erori |
| Butoanele comune de sub unelte | `npm test` | fără `NaN` sau erori |
| Calendar: 15 mai 1848 (stil nou) = 3 mai (stil vechi) | `npm test` | corect |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | comparat cu pagina „Romanian Braille” și cu tabela liblouis `ro.ctb` | corect, după corectare |
| Criteriile de convergență | comparat cu pagina Băncii Centrale Europene | corect; excepțiile din tratat nu sunt modelate |
| Termene: zile libere și prelungirea la prima zi lucrătoare | comparat cu art. 269 alin. (2) și (4) din Codul de procedură penală | corect; nu se aplică măsurilor preventive |
| Navigarea în 27 de limbi | `npm test` | toate cheile au traducere; idiș se afișează de la dreapta la stânga |
| Jocul se poate termina | pilot automat, 77 de lumini | terminat în circa 3,5 minute de joc |
| Prima pagină a aplicației, o unealtă cu bara de butoane, ecranul de start al jocului | văzute randate | fără defecte vizibile după o corectură |

## Ce nu a fost verificat

- Celelalte 67 de unelte nu au fost comparate cu o sursă. Factorii de reducere pentru oțel au fost căutați și nu au fost găsiți într-o sursă deschisă.
- Nicio unealtă nu a fost verificată de autorul lucrării care a inspirat-o.
- Lucrările premiate nu au fost citite.
- Sunetul (gamele, corul, graficul sonor, jocul după sunet) nu a fost ascultat.
- Cele mai multe ecrane nu au fost văzute randate; nimic nu a fost încercat pe un telefon real.
- Traducerile în cele 26 de limbi în afara românei sunt asistate de IA și nu au fost revăzute de vorbitori nativi. Încrederea este cea mai scăzută pentru romani (ortografie cu č/š/ž, nu cea școlară din România), tătară crimeeană (ortografia standard, nu una dobrogeană), idiș și rutenă (forme apropiate de Prešov); pentru albaneză, armeană, macedoneană și sârbă termenii de specialitate cer o verificare. „Monte Carlo” a rămas cu litere latine și în limbile cu alfabet chirilic.
- Reperele de pe axa timpului sunt aproximative și puse din cunoștințe generale.

## Cum poți ajuta

Dacă ești autorul unei lucrări premiate sau specialist într-un domeniu, deschide o problemă în depozit cu numele uneltei, ce este greșit și sursa corectă. Uneltele corectate astfel primesc mențiunea „verificată de autor”, cu numele și data.

## Traducerile documentației

README-urile (27 de limbi) și `docs/i18n/<cod>/` (ghid și starea verificării, 26 de limbi) sunt traduse cu IA. Controlat automat: structura, adresele și absența cuvintelor cu litere din două alfabete. Nerevăzute de vorbitori nativi; încredere scăzută la romani, tătara crimeeană, idiș și rusina panonă.
