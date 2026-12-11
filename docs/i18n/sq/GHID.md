# Udhëzues përdorimi

LAURI ka tri faqe: prezantimin (`index.html`), mjetet (`app/index.html`) dhe lojën (`univers/index.html`). Të gjitha punojnë pa internet, drejtpërdrejt nga skedari.

## Mjetet

1. **Zgjidh një mjet** nga rrjeta me pesë nivele, nga konvertimet te simulimet. Nën emër shikon nivelin dhe shkallën e besueshmërisë: „krahasuar me burimin” ose „nga njohuritë e përgjithshme”.
2. **Ndrysho fushat.** Rezultati rillogaritet menjëherë, ndërsa vlerat ruhen në shfletues. „Vlerat fillestare” i rivendos.
3. **Përdor butonat nën mjet:**

| Butoni | Çfarë bën |
|---|---|
| Fleta e llogaritjes | Hyrjet, rezultati, kufijtë e modelit dhe një kod `L1.…` nga i cili kushdo mund ta ripërsërisë llogaritjen |
| Kërko së prapthi | Vendos rezultatin e dëshiruar; mjeti kërkon vlerën e një fushe |
| Pasiguria | 400 simulime me hyrje të ndryshuara; merr intervalin 90 % |
| Çfarë ka rëndësi | Fushat e renditura sipas sa e lëvizin rezultatin me +10 % |
| Vlefshmëria | Midis cilave vlera të secilës fushë formula ende jep rezultat |
| Vëre në raft | E ruan rezultatin që ta vësh me një shtypje në një mjet tjetër |
| Lidh një fushë | Fusha, në çdo hapje, merr rezultatin e freskët të një mjeti tjetër |
| Në ditar | E regjistron llogaritjen në ditar, nga ku mund të ripërsëritet |
| Kapsulë parashikimi | Vulos një parashikim deri në një datë dhe pastaj ta mat gabimin |
| Dëgjo grafikun, Grafik braille | Kurba e parë e grafikut, si tingull ose si matricë pikash braille |
| Motiv muzikor | Shifrat e rezultatit, të kënduara në një shkallë pentatonike |

Kërkimi i kundërt, pasiguria, „Çfarë ka rëndësi” dhe „Vlefshmëria” shfaqen vetëm te mjetet me rezultat numerik dhe pa simulim të rastësishëm (33 nga 70).

## Seksionet nën mjete

- **Misionet:** pesë probleme që kërkojnë disa mjete, me hapa që mund t'i shënosh.
- **Boshti i kohës së thellë:** ku ndodhet në kohë ajo që studiojnë punimet. Pikat e referimit janë të përafërta.
- **Universi yt:** katër vlera bëhen një kod `U1-…` për lojën; dy kode mund të kryqëzohen.
- **Vula e autorit:** drafti i një letre ku i kërkon autorit të një punimi ta verifikojë mjetin.
- **Botimi:** eksporton katalogun si JSON ose ngarkon listën e çmimeve të një viti tjetër.
- **Zinxhiri i gjallë:** vizatimi i mjeteve të lidhura mes tyre.
- **Ditari dhe kapsulat:** llogaritjet e ruajtura dhe parashikimet e vulosura.
- **Punishtja e mjeteve:** shkruan një mjet të ri nga fusha dhe një formulë.

### Gjuha e punishtes

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Lejohen `+ - * / ^`, kllapat, `pi`, `e` dhe funksionet `sqrt ln log exp sin cos tan abs min max round`. Çdo gjë tjetër refuzohet. Mjeti dërgohet si kod `A1.…`.

### Vendimi në grup

Te mjeti „Vendim”, çdo anëtar vendos peshat e veta dhe kopjon kodin `P1.…`. Ai që mbledh kodet i ngjit një nga një dhe sheh kriterin ku grupi ndahet dhe nëse mospajtimi e ndryshon fituesin.

## Loja „Universi i dafinave”

- Mbaje gishtin ose kursorin mbi një dritë dhe anija drejtohet drejt saj; funksionojnë edhe tastet me shigjeta.
- Çdo shtresë ka ligjin e vet të fluturimit. Në shtresën e Tokës një grafik korrelacioni tregon drejtimin e dritës; në shtresën e Mjetit anija lëkundet si ngarkesa e një vinçi.
- „Sipas tingullit” e luan dritën më të afërt në kufje: majtas–djathtas sipas pozicionit, më lart ose më poshtë sipas lartësisë, gjithnjë e më shpesh sa afrohet. Mënyra është eksperimentale.
- Në ekranin e nisjes mund të ngjitësh një kod universi nga LAURI ose një botim tjetër të katalogut.
- „Harta e qiellit” jep yjësitë e tua si SVG, për t'u kopjuar e shtypur.

## Të dhënat e tua

Gjithçka mbetet në ruajtjen lokale të shfletuesit: vlerat, ditari, kapsulat, mjetet e punishtes, ecuria në lojë. Asgjë nuk dërgohet askund. Fshirja e të dhënave të faqes nga shfletuesi i fshin të gjitha.
