# Stan weryfikacji

Wersja 1.2.0, 11 grudnia 2026.

## Co zweryfikowano

| Rzecz | Jak | Wynik |
|---|---|---|
| Wszystkie 70 narzędzi się uruchamia | `npm test`, w jsdom | bez błędów |
| Wspólne przyciski pod narzędziami | `npm test` | bez `NaN` i błędów |
| Kalendarz: 15 maja 1848 (nowy styl) = 3 maja (stary styl) | `npm test` | poprawnie |
| Brajl: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | porównano ze stroną „Romanian Braille” i tabelą liblouis `ro.ctb` | poprawnie, po poprawce |
| Kryteria konwergencji | porównano ze stroną Europejskiego Banku Centralnego | poprawnie; wyjątki z traktatu nie są modelowane |
| Terminy: dni wolne i przedłużenie do pierwszego dnia roboczego | porównano z art. 269 ust. (2) i (4) rumuńskiego Kodeksu postępowania karnego | poprawnie; nie dotyczy środków zapobiegawczych |
| Nawigacja w 27 językach | `npm test` | wszystkie klucze mają tłumaczenie; jidysz wyświetla się od prawej do lewej |
| Grę można ukończyć | autopilot, 77 światełek | ukończona w około 3,5 minuty gry |
| Pierwsza strona aplikacji, narzędzie z paskiem przycisków, ekran startowy gry | obejrzane w renderze | bez widocznych wad po jednej poprawce |

## Czego nie zweryfikowano

- Pozostałych 67 narzędzi nie porównano ze źródłem. Współczynniki redukcji dla stali były szukane i nie znaleziono ich w otwartym źródle.
- Żadnego narzędzia nie sprawdził autor pracy, która je zainspirowała.
- Nagrodzonych prac nie przeczytano.
- Dźwięku (skal, chóru, wykresu dźwiękowego, gry według dźwięku) nie odsłuchano.
- Większości ekranów nie obejrzano w renderze; niczego nie wypróbowano na prawdziwym telefonie.
- Tłumaczenia na 26 języków poza rumuńskim są wspomagane przez SI i nie sprawdzili ich native speakerzy. Zaufanie jest najniższe dla romskiego (pisownia z č/š/ž, nie szkolna z Rumunii), tatarskiego krymskiego (pisownia standardowa, nie dobrudzka), jidysz i rusińskiego (formy zbliżone do preszowskich); dla albańskiego, ormiańskiego, macedońskiego i serbskiego terminy specjalistyczne wymagają sprawdzenia. „Monte Carlo” pozostało łacińskimi literami także w językach z cyrylicą.
- Punkty orientacyjne na osi czasu są przybliżone i wpisane z wiedzy ogólnej.

## Jak możesz pomóc

Jeśli jesteś autorem nagrodzonej pracy lub specjalistą w danej dziedzinie, otwórz zgłoszenie w repozytorium z nazwą narzędzia, tym, co jest błędne, i poprawnym źródłem. Narzędzia poprawione w ten sposób otrzymują adnotację „sprawdzone przez autora”, z nazwiskiem i datą.
