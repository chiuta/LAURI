# Használati útmutató

A LAURI három oldalból áll: a bemutatóból (`index.html`), az eszközökből (`app/index.html`) és a játékból (`univers/index.html`). Mind internet nélkül, közvetlenül a fájlból működik.

## Az eszközök

1. **Válassz egy eszközt** az ötszintes rácsból, az átváltásoktól a szimulációkig. A név alatt látod a szintet és a megbízhatósági fokot: „forrással összevetve” vagy „általános ismeretekből”.
2. **Módosítsd a mezőket.** Az eredmény azonnal újraszámolódik, az értékek pedig megmaradnak a böngészőben. A „Valori inițiale” visszaállítja őket.
3. **Használd az eszköz alatti gombokat:**

| Gomb | Mit csinál |
|---|---|
| Számolótábla | Bemenetek, eredmény, a modell korlátai és egy `L1.…` kód, amelyből bárki újra elvégezheti a számítást |
| Keresés visszafelé | Megadod a kívánt eredményt; az eszköz megkeresi egy mező értékét |
| Bizonytalanság | 400 szimuláció változtatott bemenetekkel; megkapod a 90 %-os intervallumot |
| Mi számít | A mezők sorrendben aszerint, mennyire mozdítják az eredményt +10 %-nál |
| Érvényesség | Az egyes mezők mely értékei között ad a képlet még eredményt |
| Polcra tesz | Elmenti az eredményt, hogy egy érintéssel betehesd egy másik eszközbe |
| Mező összekötése | A mező minden megnyitáskor egy másik eszköz friss eredményét veszi át |
| Naplóba | A számítást beírja a naplóba, ahonnan megismételhető |
| Előrejelzési kapszula | Egy dátumig lepecsétel egy előrejelzést, majd megméri a hibádat |
| Grafikon meghallgatása, Braille-grafikon | A grafikon első görbéje hangként vagy braille-pontmátrixként |
| Zenei motívum | Az eredmény számjegyei, pentaton hangsoron megszólaltatva |

A fordított keresés, a bizonytalanság, a „Mi számít” és az „Érvényesség” csak a számszerű eredményű, véletlen szimuláció nélküli eszközöknél jelenik meg (70-ből 33).

## Az eszközök alatti szakaszok

- **Küldetések:** öt feladat, amelyhez több eszköz kell, kipipálható lépésekkel.
- **A mélyidő tengelye:** hol helyezkedik el az időben az, amit a munkák vizsgálnak. A jelölések hozzávetőlegesek.
- **A te univerzumod:** négy érték egy `U1-…` kóddá válik a játékhoz; két kód keresztezhető.
- **A szerző pecsétje:** egy levél piszkozata, amelyben megkéred egy munka szerzőjét, hogy ellenőrizze az eszközt.
- **A kiadás:** a katalógust JSON-ként exportálja, vagy betölti egy másik év díjlistáját.
- **Az élő lánc:** az egymással összekötött eszközök rajza.
- **Napló és kapszulák:** a mentett számítások és a lepecsételt előrejelzések.
- **Az eszközműhely:** mezőkből és egy képletből új eszközt írsz.

### A műhely nyelve

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Megengedett: `+ - * / ^`, zárójelek, `pi`, `e` és a `sqrt ln log exp sin cos tan abs min max round` függvények. Minden más elutasításra kerül. Az eszköz `A1.…` kódként küldhető tovább.

### Csoportos döntés

A „Decizie” eszközben minden tag megadja a súlyait, és lemásolja a `P1.…` kódot. Aki összegyűjti a kódokat, egyenként beilleszti őket, és látja, mely szempont mentén szakad ketté a csoport, és hogy az egyet nem értés megváltoztatja-e a győztest.

## A „Universul laurilor” játék

- Tartsd az ujjadat vagy a kurzort egy fényen, és a hajó afelé fordul; a nyílbillentyűk is működnek.
- Minden rétegnek saját repülési törvénye van. A Föld rétegében egy korrelációs grafikon mutatja a fény irányát; az Eszköz rétegében a hajó úgy leng, mint egy daru terhe.
- A „Hang szerint” a legközelebbi fényt a fejhallgatóban játssza vissza: balra–jobbra a helyzet szerint, magasabban vagy mélyebben a magasság szerint, egyre sűrűbben, ahogy közeledik. Ez a mód kísérleti.
- A kezdőképernyőn beilleszthetsz egy LAURI-ból származó univerzumkódot vagy a katalógus egy másik kiadását.
- Az „Égbolttérkép” a csillagképeidet SVG-ként adja, másolásra és nyomtatásra.

## Az adataid

Minden a böngésző helyi tárolójában marad: értékek, napló, kapszulák, a műhely eszközei, a játék állása. Semmi nem kerül sehová elküldésre. A webhely adatainak törlése a böngészőben mindet törli.
