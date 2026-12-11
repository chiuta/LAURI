# Stav overenia

Verzia 1.2.0, 11. decembra 2026.

## Čo bolo overené

| Vec | Ako | Výsledok |
|---|---|---|
| Všetkých 70 nástrojov sa spustí | `npm test`, v jsdom | bez chýb |
| Spoločné tlačidlá pod nástrojmi | `npm test` | bez `NaN` či chýb |
| Kalendár: 15. mája 1848 (nový štýl) = 3. mája (starý štýl) | `npm test` | správne |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | porovnané so stránkou „Romanian Braille“ a s tabuľkou liblouis `ro.ctb` | správne, po oprave |
| Konvergenčné kritériá | porovnané so stránkou Európskej centrálnej banky | správne; výnimky zo zmluvy nie sú modelované |
| Lehoty: voľné dni a predĺženie na prvý pracovný deň | porovnané s čl. 269 ods. (2) a (4) Trestného poriadku | správne; neplatí pre preventívne opatrenia |
| Navigácia v 27 jazykoch | `npm test` | všetky kľúče majú preklad; jidiš sa zobrazuje sprava doľava |
| Hru možno dohrať | autopilot, 77 svetiel | dokončené za približne 3,5 minúty hry |
| Prvá stránka aplikácie, nástroj s lištou tlačidiel, úvodná obrazovka hry | videné vykreslené | bez viditeľných chýb po jednej oprave |

## Čo nebolo overené

- Ostatných 67 nástrojov nebolo porovnaných so zdrojom. Redukčné faktory pre oceľ boli hľadané a v otvorenom zdroji sa nenašli.
- Žiadny nástroj nebol overený autorom práce, ktorá ho inšpirovala.
- Ocenené práce neboli prečítané.
- Zvuk (stupnice, zbor, zvukový graf, hra podľa zvuku) nebol vypočutý.
- Väčšina obrazoviek nebola videná vykreslená; nič nebolo vyskúšané na skutočnom telefóne.
- Preklady do 26 jazykov okrem rumunčiny sú vytvorené s pomocou AI a nerevidovali ich rodení hovoriaci. Najnižšia dôvera je pri rómčine (pravopis s č/š/ž, nie školský z Rumunska), krymskej tatarčine (štandardný pravopis, nie dobrudžský), jidiš a rusínčine (formy blízke prešovským); pri albánčine, arménčine, macedónčine a srbčine si odborné termíny vyžadujú kontrolu. „Monte Carlo“ zostalo latinkou aj v jazykoch s cyrilikou.
- Orientačné body na osi času sú približné a určené zo všeobecných vedomostí.

## Ako môžeš pomôcť

Ak si autorom ocenenej práce alebo odborníkom v nejakej oblasti, otvor v repozitári problém s názvom nástroja, čo je zle a správnym zdrojom. Takto opravené nástroje dostanú poznámku „overené autorom“ s menom a dátumom.
