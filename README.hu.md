# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · **Magyar** · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzió:** 1.2.0 · **Utolsó frissítés:** 2026-12-11

**Állapot:** első nyilvános kiadás; az eszközöket szakemberek nem ellenőrizték · **Offline:** teljes (mindkét alkalmazás egyetlen HTML-fájl, és `file://` címről is működik)

**Élő:** [bemutató](https://chiuta.github.io/LAURI/) · [eszközök](https://chiuta.github.io/LAURI/app/) · [játék](https://chiuta.github.io/LAURI/univers/)

**A Román Akadémia 2024-es díjai eszközökké váltak. És egy univerzummá.**

77 díjazott munka, 70 interaktív eszköz öt szinten, és egy játék, amelyben minden munka egy réteget ad az univerzumhoz. Két, egy-egy fájlból álló alkalmazás, offline, fiók nélkül.

Navigáció és eszköznevek: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Az eszközök tartalma (mezők, eredmények, magyarázatok) és a játék: **mind a 27 nyelven**; csak az eszköz használata közben számított szövegek (a mondatokon belüli számok) maradnak **románul**.

## Mit tartalmaz

- **LAURI (`app/`)**: a 77 munka katalógusa kereséssel és szekciószűrőkkel, valamint 70 eszköz az átváltásoktól a szimulációkig és a megerősítéses tanulásig.
- **Minden eszköz alatt**: számítási lap reprodukálható kóddal, visszafelé keresés, Monte-Carlo-bizonytalanság, érzékenység, érvényesség, napló, előrejelzési kapszulák, grafikonok hangként vagy Braille-ben.
- **Az eszközök között**: öt küldetés, értékpolc, élő kapcsolatok, amelyek a lánc mentén újraszámolnak, és egy műhely, ahol képletből saját eszközt készíthetsz.
- **Csoportos döntés**: SAW, TOPSIS, VIKOR és COPRAS egymás mellett, a nézeteltérések térképe és a módszerek vakpróbája.
- **Universul laurilor (`univers/`)**: szemlélődő repülés 14 rétegen át; minden összegyűjtött munka csillagokat, bolygót, életet, városokat, sarki fényt ad hozzá. Az eszközökből származó „univerzumkód” megváltoztatja a játék állandóit. Kísérleti, hang alapján játszható mód.

## Őszinte korlátok

- Az eszközök egyszerűsített oktatási modellek, amelyeket az egyes munkák témája vagy műfaja ihletett. Nem adják vissza a munkákat, amelyeket nem olvastunk el.
- A 70 eszközből csak 3-at vetettünk össze forrással (konvergenciakritériumok, eljárási határidők, román Braille-írás); egyiket sem ellenőrizte a munka szerzője. Minden eszköz megmutatja a megbízhatósági szintjét.
- A Braille-eszköz a munkaverziókban hibásan írta az ă, â és ț betűt; az 1.0.0 előtt két forrás alapján javítottuk.
- A tesztelés az összes eszköz automatikus megnyitásával és a játék robotpilótás végigjátszásával történt; csak néhány képernyőt láttunk megjelenítve, a hangot nem hallgattuk meg.
- Nem orvosi, jogi, pénzügyi vagy mérnöki tanácsadás.

## Használat

Nyisd meg az `index.html` (bemutató), az `app/index.html` (eszközök) vagy az `univers/index.html` (játék) fájlt egy modern böngészőben. Semmit sem kell telepíteni, és semmi sem kerül elküldésre; az értékek a böngésző helyi tárolójában maradnak.

## Tesztelés

Az `npm install && npm test` minden eszközt megnyit jsdomban, és ellenőriz néhány ismert eredményt (Node 24 vagy újabb).

## Dokumentáció

[Útmutató](docs/i18n/hu/GHID.md) · [Az eszközök és a munkák listája](docs/UNELTE.md) · [Az ellenőrzés állapota](docs/i18n/hu/VERIFICARE.md) · [Változásnapló](CHANGELOG.md) (románul).

## A lista forrása

A Román Akadémia közleménye a 2024-es díjairól, amelyeket 2026. december 9-én és 10-én adtak át. A „nem ítélték oda” jelzésű díjak kimaradtak.

## Licenc

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
