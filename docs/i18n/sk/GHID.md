# Návod na použitie

LAURI má tri stránky: prezentáciu (`index.html`), nástroje (`app/index.html`) a hru (`univers/index.html`). Všetky fungujú bez internetu, priamo zo súboru.

## Nástroje

1. **Vyber nástroj** z mriežky s piatimi úrovňami, od prevodov po simulácie. Pod názvom vidíš úroveň a stupeň dôvery: „porovnané so zdrojom“ alebo „zo všeobecných vedomostí“.
2. **Zmeň polia.** Výsledok sa prepočíta okamžite a hodnoty sa uchovajú v prehliadači. „Východiskové hodnoty“ ich vrátia späť.
3. **Použi tlačidlá pod nástrojom:**

| Tlačidlo | Čo robí |
|---|---|
| Výpočtový list | Vstupy, výsledok, hranice modelu a kód `L1.…`, z ktorého môže ktokoľvek výpočet zopakovať |
| Hľadaj naopak | Zadáš požadovaný výsledok; nástroj hľadá hodnotu jedného poľa |
| Neistota | 400 simulácií s menenými vstupmi; dostaneš 90 % interval |
| Čo záleží | Polia zoradené podľa toho, ako veľmi pohnú výsledkom pri +10 % |
| Platnosť | V akom rozsahu hodnôt každého poľa vzorec ešte dáva výsledok |
| Daj na poličku | Uchová výsledok, aby si ho jedným stlačením vložil do iného nástroja |
| Prepoj pole | Pole pri každom otvorení preberie čerstvý výsledok iného nástroja |
| Do denníka | Zapíše výpočet do denníka, z ktorého sa dá zopakovať |
| Kapsula predpovede | Zapečatí predpoveď do určitého dátumu a potom zmeria tvoju chybu |
| Počúvaj graf, Braillov graf | Prvá krivka grafu ako zvuk alebo ako matica braillových bodov |
| Hudobný motív | Číslice výsledku zahrané na pentatonickej stupnici |

Spätné hľadanie, neistota, „Čo záleží“ a „Platnosť“ sa zobrazujú len pri nástrojoch s číselným výsledkom a bez náhodnej simulácie (33 zo 70).

## Sekcie pod nástrojmi

- **Misie:** päť úloh, ktoré vyžadujú viac nástrojov, s odškrtávacími krokmi.
- **Os hlbokého času:** kde v čase leží to, čo práce skúmajú. Orientačné body sú približné.
- **Tvoj vesmír:** štyri hodnoty sa zmenia na kód `U1-…` pre hru; dva kódy možno skrížiť.
- **Pečať autora:** koncept listu, ktorým požiadaš autora práce, aby nástroj overil.
- **Vydanie:** exportuje katalóg ako JSON alebo načíta zoznam ocenení z iného roka.
- **Živý reťazec:** náčrt vzájomne prepojených nástrojov.
- **Denník a kapsuly:** uložené výpočty a zapečatené predpovede.
- **Dielňa nástrojov:** nový nástroj napíšeš z polí a vzorca.

### Jazyk dielne

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Povolené sú `+ - * / ^`, zátvorky, `pi`, `e` a funkcie `sqrt ln log exp sin cos tan abs min max round`. Čokoľvek iné sa odmietne. Nástroj sa odosiela ako kód `A1.…`.

### Rozhodovanie v skupine

V nástroji „Rozhodnutie“ každý člen zadá svoje váhy a skopíruje kód `P1.…`. Ten, kto kódy zbiera, ich vkladá jeden po druhom a uvidí kritérium, v ktorom sa skupina rozchádza, a či nezhoda mení víťaza.

## Hra „Vesmír vavrínov“

- Drž prst alebo kurzor na svetle a loď poletí k nemu; fungujú aj šípky na klávesnici.
- Každá vrstva má svoj zákon letu. Vo vrstve Zeme ukazuje smer svetla korelačný graf; vo vrstve Nástroja sa loď kýve ako náklad žeriava.
- „Podľa zvuku“ prehráva najbližšie svetlo v slúchadlách: vľavo–vpravo podľa polohy, vyššie alebo nižšie podľa výšky, čoraz častejšie, ako sa približuje. Režim je experimentálny.
- Na úvodnej obrazovke môžeš vložiť kód vesmíru z LAURI alebo iné vydanie katalógu.
- „Mapa oblohy“ poskytne tvoje súhvezdia ako SVG na skopírovanie a vytlačenie.

## Tvoje údaje

Všetko zostáva v lokálnom úložisku prehliadača: hodnoty, denník, kapsuly, nástroje z dielne, postup v hre. Nič sa nikam neodosiela. Vymazanie údajov stránky v prehliadači vymaže všetko.
