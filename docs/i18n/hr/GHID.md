# Vodič za korištenje

LAURI ima tri stranice: predstavljanje (`index.html`), alate (`app/index.html`) i igru (`univers/index.html`). Sve rade bez interneta, izravno iz datoteke.

## Alati

1. **Odaberi alat** iz mreže s pet razina, od pretvorbi do simulacija. Ispod naziva vidiš razinu i stupanj pouzdanosti: „usporedeno s izvorom” ili „iz općeg znanja”.
2. **Promijeni polja.** Rezultat se preračunava odmah, a vrijednosti se čuvaju u pregledniku. „Početne vrijednosti” ih vraćaju.
3. **Koristi gumbe ispod alata:**

| Gumb | Što radi |
|---|---|
| Radni list | Ulazi, rezultat, granice modela i kod `L1.…` iz kojeg bilo tko može ponoviti izračun |
| Traži unatrag | Zadaš željeni rezultat; alat traži vrijednost jednog polja |
| Nesigurnost | 400 simulacija s promijenjenim ulazima; dobivaš 90 % interval |
| Što je važno | Polja poredana prema tome koliko pomiču rezultat pri +10 % |
| Valjanost | U kojem rasponu vrijednosti svakog polja formula još daje rezultat |
| Stavi na policu | Čuva rezultat da ga jednim pritiskom staviš u drugi alat |
| Poveži polje | Polje pri svakom otvaranju preuzima svježi rezultat drugog alata |
| U dnevnik | Upisuje izračun u dnevnik iz kojeg se može ponoviti |
| Kapsula prognoze | Zapečati prognozu do određenog datuma, a zatim izmjeri tvoju pogrešku |
| Slušaj graf, Brailleov graf | Prva krivulja grafa kao zvuk ili kao matrica brailleovih točaka |
| Glazbeni motiv | Znamenke rezultata odsvirane na pentatonskoj ljestvici |

Obrnuto traženje, nesigurnost, „Što je važno” i „Valjanost” pojavljuju se samo kod alata s numeričkim rezultatom i bez slučajne simulacije (33 od 70).

## Odjeljci ispod alata

- **Misije:** pet zadataka koji traže više alata, s koracima koje možeš označiti.
- **Os dubokog vremena:** gdje u vremenu leži ono što radovi proučavaju. Oslonci su približni.
- **Tvoj svemir:** četiri vrijednosti postaju kod `U1-…` za igru; dva koda mogu se križati.
- **Pečat autora:** nacrt pisma kojim od autora rada tražiš da provjeri alat.
- **Izdanje:** izvozi katalog kao JSON ili učitava popis nagrada iz druge godine.
- **Živi lanac:** crtež međusobno povezanih alata.
- **Dnevnik i kapsule:** sačuvani izračuni i zapečaćene prognoze.
- **Radionica alata:** novi alat pišeš od polja i formule.

### Jezik radionice

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Dopušteni su `+ - * / ^`, zagrade, `pi`, `e` i funkcije `sqrt ln log exp sin cos tan abs min max round`. Sve ostalo se odbija. Alat se šalje kao kod `A1.…`.

### Odluka u grupi

U alatu „Odluka” svaki član postavlja svoje težine i kopira kod `P1.…`. Tko skuplja kodove, lijepi ih jedan po jedan i vidi kriterij oko kojeg se grupa razilazi te mijenja li neslaganje pobjednika.

## Igra „Svemir lovora”

- Drži prst ili pokazivač na svjetlu i letjelica kreće prema njemu; rade i tipke sa strelicama.
- Svaki sloj ima svoj zakon leta. U sloju Zemlje korelacijski graf pokazuje smjer svjetla; u sloju Alata letjelica se njiše kao teret dizalice.
- „Po zvuku” reproducira najbliže svjetlo u slušalicama: lijevo–desno prema položaju, više ili niže prema visini, sve češće kako se približava. Način je eksperimentalan.
- Na početnom zaslonu možeš zalijepiti kod svemira iz LAURI-ja ili drugo izdanje kataloga.
- „Karta neba” daje tvoja zviježđa kao SVG, za kopiranje i ispis.

## Tvoji podaci

Sve ostaje u lokalnoj pohrani preglednika: vrijednosti, dnevnik, kapsule, alati iz radionice, napredak u igri. Ništa se nikamo ne šalje. Brisanje podataka stranice u pregledniku briše sve.
