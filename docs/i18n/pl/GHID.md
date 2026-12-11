# Przewodnik użytkownika

LAURI ma trzy strony: prezentację (`index.html`), narzędzia (`app/index.html`) i grę (`univers/index.html`). Wszystkie działają bez internetu, prosto z pliku.

## Narzędzia

1. **Wybierz narzędzie** z siatki o pięciu poziomach, od przeliczeń po symulacje. Pod nazwą zobaczysz poziom i stopień zaufania: „porównane ze źródłem” lub „z wiedzy ogólnej”.
2. **Zmieniaj pola.** Wynik przelicza się od razu, a wartości zostają w przeglądarce. „Wartości początkowe” je przywraca.
3. **Używaj przycisków pod narzędziem:**

| Przycisk | Co robi |
|---|---|
| Arkusz obliczeń | Dane wejściowe, wynik, granice modelu i kod `L1.…`, z którego każdy może odtworzyć obliczenie |
| Szukaj wstecz | Ustawiasz pożądany wynik; narzędzie szuka wartości jednego pola |
| Niepewność | 400 symulacji ze zmienionymi danymi wejściowymi; otrzymujesz przedział 90 % |
| Co się liczy | Pola uporządkowane według tego, jak bardzo zmieniają wynik przy +10 % |
| Zakres ważności | Między jakimi wartościami każdego pola wzór nadal daje wynik |
| Odłóż na półkę | Zachowuje wynik, by jednym dotknięciem wstawić go do innego narzędzia |
| Powiąż pole | Pole przy każdym otwarciu pobiera świeży wynik innego narzędzia |
| Do dziennika | Zapisuje obliczenie w dzienniku, skąd można je odtworzyć |
| Kapsuła prognozy | Zapieczętowuje prognozę do określonej daty, a potem mierzy twój błąd |
| Posłuchaj wykresu, Wykres brajlowski | Pierwsza krzywa wykresu jako dźwięk lub jako macierz punktów brajlowskich |
| Motyw muzyczny | Cyfry wyniku zagrane w skali pentatonicznej |

Wyszukiwanie wsteczne, niepewność, „Co się liczy” i „Zakres ważności” pojawiają się tylko przy narzędziach z wynikiem liczbowym i bez symulacji losowej (33 z 70).

## Sekcje pod narzędziami

- **Misje:** pięć problemów wymagających kilku narzędzi, z krokami do odhaczania.
- **Oś głębokiego czasu:** gdzie w czasie leży to, co badają prace. Punkty orientacyjne są przybliżone.
- **Twój wszechświat:** cztery wartości stają się kodem `U1-…` do gry; dwa kody można skrzyżować.
- **Pieczęć autora:** szkic listu, w którym prosisz autora pracy o sprawdzenie narzędzia.
- **Wydanie:** eksportuje katalog jako JSON lub wczytuje listę nagród z innego roku.
- **Żywy łańcuch:** rysunek narzędzi powiązanych ze sobą.
- **Dziennik i kapsuły:** zachowane obliczenia i zapieczętowane prognozy.
- **Pracownia narzędzi:** piszesz nowe narzędzie z pól i wzoru.

### Język pracowni

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Dozwolone są `+ - * / ^`, nawiasy, `pi`, `e` oraz funkcje `sqrt ln log exp sin cos tan abs min max round`. Wszystko inne jest odrzucane. Narzędzie wysyła się jako kod `A1.…`.

### Decyzja grupowa

W narzędziu „Decyzja” każdy członek ustawia swoje wagi i kopiuje kod `P1.…`. Osoba zbierająca kody wkleja je jeden po drugim i widzi kryterium, wokół którego grupa się dzieli, oraz czy niezgoda zmienia zwycięzcę.

## Gra „Wszechświat laurów”

- Przytrzymaj palec lub kursor na światełku, a statek poleci ku niemu; działają też klawisze strzałek.
- Każda warstwa ma własne prawo lotu. W warstwie Ziemi wykres korelacji pokazuje kierunek światła; w warstwie Narzędzia statek kołysze się jak ładunek żurawia.
- „Według dźwięku” odtwarza najbliższe światło w słuchawkach: lewo–prawo według położenia, wyżej lub niżej według wysokości, coraz częściej w miarę zbliżania. Tryb jest eksperymentalny.
- Na ekranie startowym możesz wkleić kod wszechświata z LAURI lub inne wydanie katalogu.
- „Mapa nieba” podaje twoje gwiazdozbiory jako SVG, do skopiowania i wydrukowania.

## Twoje dane

Wszystko zostaje w lokalnej pamięci przeglądarki: wartości, dziennik, kapsuły, narzędzia z pracowni, postęp w grze. Nic nie jest nigdzie wysyłane. Usunięcie danych witryny z przeglądarki usuwa je wszystkie.
