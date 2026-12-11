# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 1.2.0 · **Posljednje ažuriranje:** 2026-12-11

**Status:** prvo javno izdanje; alate nisu pregledali stručnjaci · **Offline:** potpuno (svaka aplikacija je jedna HTML datoteka i radi s `file://`)

**Online:** [prezentacija](https://chiuta.github.io/LAURI/) · [alati](https://chiuta.github.io/LAURI/app/) · [igra](https://chiuta.github.io/LAURI/univers/)

**Nagrade Rumunjske akademije za 2024. pretvorene u alate. I u svemir.**

77 nagrađenih djela, 70 interaktivnih alata na pet razina i igra u kojoj svako djelo dodaje sloj svemiru. Dvije aplikacije u jednoj datoteci, offline, bez računa.

Navigacija i nazivi alata: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Sadržaj alata (polja, rezultati, objašnjenja) i igra: **na svih 27 jezika**; samo tekstovi izračunati tijekom korištenja alata (brojevi unutar rečenica) ostaju **na rumunjskom**.

## Što je unutra

- **LAURI (`app/`)**: katalog svih 77 djela s pretraživanjem i filtrima odjeljaka te 70 alata poredanih od pretvorbi jedinica do simulacija i podržanog učenja.
- **Ispod svakog alata**: proračunski list s ponovljivim kodom, rješavanje unatrag, nesigurnost metodom Monte Carlo, osjetljivost („što je važno"), provjera valjanosti, dnevnik, kapsule prognoza, grafikoni kao zvuk ili brajica.
- **Između alata**: pet misija, polica vrijednosti, žive veze koje se preračunavaju duž lanca i radionica u kojoj prema formuli definirate vlastiti alat.
- **Grupna odluka**: SAW, TOPSIS, VIKOR i COPRAS jedan uz drugi, karta neslaganja među članovima i slijepi test metoda.
- **Universul laurilor (`univers/`)**: kontemplativan let kroz 14 slojeva; svako prikupljeno djelo dodaje zvijezde, planet, život, gradove, polarne svjetlosti. „Kod svemira" iz alata mijenja konstante igre. Eksperimentalni način igranja po zvuku.

## Iskrena ograničenja

- Alati su pojednostavljeni nastavni modeli inspirirani temom ili žanrom svakog djela. Ne reproduciraju djela, koja nisu pročitana.
- Samo 3 od 70 alata uspoređena su s izvorom (kriteriji konvergencije, proceduralni rokovi, rumunjska brajica); nijedan nije provjerio autor djela. Svaki alat prikazuje svoju razinu pouzdanosti.
- Alat za brajicu u predizdanjima pogrešno je zapisivao ă, â i ț; ispravljeno prema dva izvora prije verzije 1.0.0.
- Testirano automatskim otvaranjem svakog alata i autopilotom igre; vizualno je pregledano samo nekoliko zaslona, a zvuk nije preslušan.
- Nije medicinski, pravni, financijski ni inženjerski savjet.

## Upotreba

Otvorite `index.html` (prezentacija), `app/index.html` (alati) ili `univers/index.html` (igra) u bilo kojem modernom pregledniku. Ništa se ne instalira i ništa se nikamo ne šalje; vrijednosti ostaju u lokalnoj pohrani preglednika.

## Test

`npm install && npm test` otvara svaki alat u jsdom-u i provjerava nekoliko poznatih rezultata (Node 24 ili noviji).

## Dokumentacija

[Korisnički priručnik](docs/i18n/hr/GHID.md) · [Popis alata i njihovih djela](docs/UNELTE.md) · [Stanje provjere](docs/i18n/hr/VERIFICARE.md) · [Popis promjena](CHANGELOG.md) (na rumunjskom).

## Izvor popisa

Obavijest Rumunjske akademije o nagradama za 2024., dodijeljenima 9. i 10. prosinca 2026. Nagrade označene kao „nije dodijeljena" izostavljene su.

## Licenca

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
