# Stav ověření

Verze 1.2.0, 11. prosince 2026.

## Co bylo ověřeno

| Věc | Jak | Výsledek |
|---|---|---|
| Všech 70 nástrojů se spustí | `npm test`, v jsdom | bez chyb |
| Společná tlačítka pod nástroji | `npm test` | bez `NaN` nebo chyb |
| Kalendář: 15. května 1848 (nový styl) = 3. května (starý styl) | `npm test` | správně |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | porovnáno se stránkou „Romanian Braille“ a s tabulkou liblouis `ro.ctb` | správně, po opravě |
| Konvergenční kritéria | porovnáno se stránkou Evropské centrální banky | správně; výjimky ze smlouvy nejsou modelovány |
| Lhůty: volné dny a prodloužení na první pracovní den | porovnáno s čl. 269 odst. (2) a (4) rumunského trestního řádu | správně; neuplatní se u předběžných opatření |
| Navigace ve 27 jazycích | `npm test` | všechny klíče mají překlad; jidiš se zobrazuje zprava doleva |
| Hru lze dokončit | autopilot, 77 světel | dokončena za přibližně 3,5 minuty hry |
| První stránka aplikace, nástroj s lištou tlačítek, úvodní obrazovka hry | viděno vykresleně | bez viditelných vad po jedné opravě |

## Co ověřeno nebylo

- Zbylých 67 nástrojů nebylo porovnáno se zdrojem. Redukční faktory pro ocel byly hledány a v otevřeném zdroji nenalezeny.
- Žádný nástroj neověřil autor práce, která ho inspirovala.
- Oceněné práce nebyly přečteny.
- Zvuk (stupnice, sbor, zvukový graf, hra podle zvuku) nebyl poslouchán.
- Většina obrazovek nebyla viděna vykresleně; nic nebylo vyzkoušeno na skutečném telefonu.
- Překlady do 26 jazyků kromě rumunštiny jsou podpořeny umělou inteligencí a rodilí mluvčí je nerevidovali. Důvěra je nejnižší pro romštinu (pravopis s č/š/ž, nikoli školní z Rumunska), krymskou tatarštinu (standardní pravopis, nikoli dobrudžský), jidiš a rusínštinu (tvary blízké prešovským); u albánštiny, arménštiny, makedonštiny a srbštiny vyžadují odborné termíny kontrolu. „Monte Carlo“ zůstalo latinkou i v jazycích s cyrilicí.
- Orientační body na ose času jsou přibližné a doplněné z obecných znalostí.

## Jak můžeš pomoci

Pokud jsi autorem oceněné práce nebo odborníkem v daném oboru, otevři v repozitáři problém s názvem nástroje, co je špatně a správným zdrojem. Takto opravené nástroje získají poznámku „ověřeno autorem“, se jménem a datem.
