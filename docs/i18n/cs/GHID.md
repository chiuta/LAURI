# Návod k použití

LAURI má tři stránky: prezentaci (`index.html`), nástroje (`app/index.html`) a hru (`univers/index.html`). Všechny fungují bez internetu, přímo ze souboru.

## Nástroje

1. **Vyber nástroj** z mřížky o pěti úrovních, od převodů po simulace. Pod názvem vidíš úroveň a stupeň důvěry: „porovnáno se zdrojem“ nebo „z obecných znalostí“.
2. **Měň pole.** Výsledek se přepočítá okamžitě a hodnoty zůstanou v prohlížeči. „Výchozí hodnoty“ je obnoví.
3. **Používej tlačítka pod nástrojem:**

| Tlačítko | Co dělá |
|---|---|
| Pracovní list | Vstupy, výsledek, meze modelu a kód `L1.…`, z něhož může kdokoli výpočet zopakovat |
| Hledej zpětně | Zadáš požadovaný výsledek; nástroj hledá hodnotu jednoho pole |
| Nejistota | 400 simulací s proměnlivými vstupy; dostaneš 90% interval |
| Co záleží | Pole seřazená podle toho, jak moc mění výsledek při +10 % |
| Platnost | Mezi jakými hodnotami každého pole vzorec ještě dává výsledek |
| Odlož na polici | Uloží výsledek, abys ho jedním klepnutím vložil do jiného nástroje |
| Propoj pole | Pole při každém otevření převezme čerstvý výsledek jiného nástroje |
| Do deníku | Zapíše výpočet do deníku, odkud jej lze zopakovat |
| Kapsle předpovědi | Zapečetí předpověď do určitého data a poté změří tvou chybu |
| Poslechni graf, Braillův graf | První křivka grafu jako zvuk nebo jako matice braillských bodů |
| Hudební motiv | Číslice výsledku zahrané v pentatonické stupnici |

Zpětné hledání, nejistota, „Co záleží“ a „Platnost“ se objevují jen u nástrojů s číselným výsledkem a bez náhodné simulace (33 ze 70).

## Sekce pod nástroji

- **Mise:** pět úloh vyžadujících více nástrojů, s kroky k odškrtávání.
- **Osa hlubokého času:** kde v čase leží to, co práce zkoumají. Orientační body jsou přibližné.
- **Tvůj vesmír:** čtyři hodnoty se stanou kódem `U1-…` pro hru; dva kódy lze zkřížit.
- **Pečeť autora:** koncept dopisu, jímž žádáš autora práce, aby nástroj ověřil.
- **Vydání:** exportuje katalog jako JSON nebo načte seznam cen z jiného roku.
- **Živý řetěz:** nákres vzájemně propojených nástrojů.
- **Deník a kapsle:** uložené výpočty a zapečetěné předpovědi.
- **Dílna nástrojů:** napíšeš nový nástroj z polí a vzorce.

### Jazyk dílny

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Povoleny jsou `+ - * / ^`, závorky, `pi`, `e` a funkce `sqrt ln log exp sin cos tan abs min max round`. Cokoli jiného je odmítnuto. Nástroj se odesílá jako kód `A1.…`.

### Skupinové rozhodnutí

V nástroji „Rozhodnutí“ každý člen nastaví své váhy a zkopíruje kód `P1.…`. Kdo kódy sbírá, vkládá je jeden po druhém a vidí kritérium, na kterém se skupina rozchází, a zda neshoda mění vítěze.

## Hra „Vesmír vavřínů“

- Drž prst nebo kurzor na světle a loď se k němu zaměří; fungují i šipky na klávesnici.
- Každá vrstva má svůj zákon letu. Ve vrstvě Země ukazuje směr světla korelační graf; ve vrstvě Nástroje se loď houpe jako náklad jeřábu.
- „Podle zvuku“ přehrává nejbližší světlo ve sluchátkách: vlevo–vpravo podle polohy, výše nebo níže podle výšky, stále častěji, jak se přibližuješ. Režim je experimentální.
- Na úvodní obrazovce můžeš vložit kód vesmíru z LAURI nebo jiné vydání katalogu.
- „Mapa oblohy“ poskytne tvá souhvězdí jako SVG, ke zkopírování a vytištění.

## Tvá data

Vše zůstává v místním úložišti prohlížeče: hodnoty, deník, kapsle, nástroje z dílny, postup ve hře. Nic se nikam neodesílá. Smazání dat webu z prohlížeče smaže všechna.
