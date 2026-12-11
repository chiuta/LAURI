# Gvidilo pri uzado

LAURI havas tri paĝojn: la prezenton (`index.html`), la ilojn (`app/index.html`) kaj la ludon (`univers/index.html`). Ĉiuj funkcias sen interreto, rekte el dosiero.

## La iloj

1. **Elektu ilon** el la krado kun kvin niveloj, de konvertoj ĝis simuladoj. Sub la nomo vi vidas la nivelon kaj la gradon de fido: „komparita kun la fonto” aŭ „el ĝeneralaj scioj”.
2. **Ŝanĝu la kampojn.** La rezulto rekalkuliĝas surloke, kaj la valoroj konserviĝas en la retumilo. „Komencaj valoroj” restarigas ilin.
3. **Uzu la butonojn sub la ilo:**

| Butono | Kion ĝi faras |
|---|---|
| Kalkulfolio | Enigoj, rezulto, limoj de la modelo kaj kodo `L1.…`, el kiu iu ajn povas refari la kalkulon |
| Serĉi inverse | Vi fiksas la deziratan rezulton; la ilo serĉas la valoron de kampo |
| Necerteco | 400 simuladoj kun variitaj enigoj; vi ricevas la 90 %-an intervalon |
| Kio gravas | La kampoj ordigitaj laŭ tio, kiom ili movas la rezulton ĉe +10 % |
| Valideco | Inter kiuj valoroj de ĉiu kampo la formulo ankoraŭ donas rezulton |
| Meti sur breton | Konservas la rezulton por meti ĝin per unu premo en alian ilon |
| Ligi kampon | La kampo, ĉe ĉiu malfermo, prenas la freŝan rezulton de alia ilo |
| En la taglibron | Notas la kalkulon en la taglibro, el kie oni povas refari ĝin |
| Prognoza kapsulo | Sigelas prognozon ĝis dato kaj poste mezuras vian eraron |
| Aŭskulti la grafikaĵon, Brajla grafikaĵo | La unua kurbo de la grafikaĵo, kiel sono aŭ kiel matrico de brajlaj punktoj |
| Muzika motivo | La ciferoj de la rezulto, kantataj per pentatona gamo |

Inversa serĉo, necerteco, „Kio gravas” kaj „Valideco” aperas nur ĉe iloj kun cifereca rezulto kaj sen hazarda simulado (33 el 70).

## La sekcioj sub la iloj

- **Misioj:** kvin problemoj, kiuj postulas plurajn ilojn, kun markeblaj paŝoj.
- **Akso de la profunda tempo:** kie en la tempo troviĝas tio, kion la verkoj studas. La ĉefpunktoj estas proksimumaj.
- **Via universo:** kvar valoroj fariĝas kodo `U1-…` por la ludo; du kodojn eblas kruci.
- **Sigelo de la aŭtoro:** malneto de letero, per kiu vi petas la aŭtoron de verko kontroli la ilon.
- **Eldono:** eksportas la katalogon kiel JSON aŭ ŝargas la liston de premioj de alia jaro.
- **Viva ĉeno:** la desegno de la iloj ligitaj inter si.
- **Taglibro kaj kapsuloj:** la konservitaj kalkuloj kaj la sigelitaj prognozoj.
- **Ilejo:** vi verkas novan ilon el kampoj kaj formulo.

### La lingvo de la ilejo

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Estas permesataj `+ - * / ^`, krampoj, `pi`, `e` kaj la funkcioj `sqrt ln log exp sin cos tan abs min max round`. Ĉio alia estas rifuzata. La ilo estas sendata kiel kodo `A1.…`.

### Decido en grupo

En la ilo „Decido” ĉiu membro metas siajn pezojn kaj kopias la kodon `P1.…`. Kiu kolektas la kodojn, algluas ilin unu post alia kaj vidas la kriterion, pri kiu la grupo disiĝas, kaj ĉu la malkonsento ŝanĝas la gajnanton.

## La ludo „Universo de la laŭroj”

- Tenu la fingron aŭ la kursoron sur lumo kaj la ŝipo direktiĝas al ĝi; funkcias ankaŭ la sagoklavoj.
- Ĉiu tavolo havas flugleĝon. En la tavolo de la Tero korelacia grafikaĵo montras la direkton de la lumo; en la tavolo de la Ilo la ŝipo balanciĝas kiel la ŝarĝo de gruo.
- „Laŭ sono” ludas en la kapaŭskultiloj la plej proksiman lumon: maldekstre–dekstre laŭ pozicio, pli alte aŭ pli malalte laŭ alteco, ĉiam pli ofte dum ĝi alproksimiĝas. La reĝimo estas eksperimenta.
- Sur la startekrano vi povas alglui universan kodon el LAURI aŭ alian eldonon de la katalogo.
- „Mapo de la ĉielo” donas viajn konstelaciojn kiel SVG, por kopiado kaj presado.

## Viaj datumoj

Ĉio restas en la loka konservejo de la retumilo: valoroj, taglibro, kapsuloj, iloj el la ilejo, progreso en la ludo. Nenio estas sendata ien. Forigo de la retejaj datumoj en la retumilo forigas ĉion.
