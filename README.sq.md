# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 1.2.0 · **Përditësimi i fundit:** 2026-12-11

**Statusi:** botimi i parë publik; mjetet nuk janë shqyrtuar nga specialistë · **Offline:** i plotë (çdo aplikacion është një skedar HTML dhe punon nga `file://`)

**Online:** [prezantimi](https://chiuta.github.io/LAURI/) · [mjetet](https://chiuta.github.io/LAURI/app/) · [loja](https://chiuta.github.io/LAURI/univers/)

**Çmimet e Akademisë Rumune për vitin 2024, të shndërruara në mjete. Dhe në një univers.**

77 vepra të shpërblyera, 70 mjete interaktive në pesë nivele dhe një lojë ku çdo vepër shton një shtresë në univers. Dy aplikacione në një skedar, offline, pa llogari.

Navigimi dhe emrat e mjeteve: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Përmbajtja e mjeteve (fushat, rezultatet, shpjegimet): **në të 27 gjuhët**; tekstet e llogaritura gjatë përdorimit të një mjeti (numrat brenda fjalive) dhe loja mbeten **vetëm në rumanisht**.

## Çfarë ka brenda

- **LAURI (`app/`)**: një katalog i të 77 veprave me kërkim dhe filtra sipas seksioneve, si dhe 70 mjete të renditura nga shndërrimet e njësive te simulimet dhe të nxënit përforcues.
- **Nën çdo mjet**: fletë llogaritjeje me kod të riprodhueshëm, zgjidhje në kahun e kundërt, pasiguri Monte Carlo, ndjeshmëri („çfarë ka rëndësi"), skanim vlefshmërie, ditar, kapsula parashikimi, grafikë si tingull ose si Brajl.
- **Mes mjeteve**: pesë misione, një raft vlerash, lidhje të gjalla që rillogariten përgjatë një zinxhiri dhe një punishte ku përcaktoni mjetin tuaj nga një formulë.
- **Vendim në grup**: SAW, TOPSIS, VIKOR dhe COPRAS krah për krah, një hartë e mospajtimit mes anëtarëve dhe një provë e verbër e metodave.
- **Universul laurilor (`univers/`)**: një fluturim kontemplativ nëpër 14 shtresa; çdo vepër e mbledhur shton yje, një planet, jetë, qytete, aurora. Një „kod universi" nga mjetet ndryshon konstantet e lojës. Mënyrë eksperimentale loje me tingull.

## Kufizime të sinqerta

- Mjetet janë modele mësimore të thjeshtuara, të frymëzuara nga tema ose zhanri i secilës vepër. Ato nuk i riprodhojnë veprat, të cilat nuk janë lexuar.
- Vetëm 3 nga 70 mjete janë krahasuar me një burim (kriteret e konvergjencës, afatet procedurale, Brajli rumun); asnjë nuk është kontrolluar nga autori i veprës. Çdo mjet tregon nivelin e vet të besueshmërisë.
- Mjeti i Brajlit i shkruante gabim ă, â dhe ț në versionet para botimit; u korrigjua sipas dy burimeve para versionit 1.0.0.
- Testuar duke hapur automatikisht çdo mjet dhe me një ekzekutim autopilot të lojës; vetëm disa ekrane u inspektuan vizualisht dhe tingulli nuk u dëgjua.
- Nuk është këshillë mjekësore, juridike, financiare apo inxhinierike.

## Përdorimi

Hapni `index.html` (prezantimi), `app/index.html` (mjetet) ose `univers/index.html` (loja) në çdo shfletues modern. Nuk instalohet asgjë dhe nuk dërgohet asgjë askund; vlerat mbeten në ruajtjen lokale të shfletuesit.

## Testi

`npm install && npm test` hap çdo mjet në jsdom dhe kontrollon disa rezultate të njohura (Node 24 ose më i ri).

## Dokumentacioni

[Udhëzuesi i përdoruesit](docs/i18n/sq/GHID.md) · [Lista e mjeteve dhe e veprave të tyre](docs/UNELTE.md) · [Gjendja e verifikimit](docs/i18n/sq/VERIFICARE.md) · [Regjistri i ndryshimeve](CHANGELOG.md) (në rumanisht).

## Burimi i listës

Njoftimi i Akademisë Rumune për çmimet e vitit 2024, të dhëna më 9 dhe 10 dhjetor 2026. Çmimet e shënuara si „nuk u dha" janë lënë jashtë.

## Licenca

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
