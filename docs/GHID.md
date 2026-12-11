# Ghid de folosire

LAURI are trei pagini: prezentarea (`index.html`), uneltele (`app/index.html`) și jocul (`univers/index.html`). Toate merg fără internet, direct din fișier.

## Uneltele

1. **Alege o unealtă** din grila pe cinci niveluri, de la conversii la simulări. Sub nume vezi nivelul și treapta de încredere: „comparată cu sursa” sau „din cunoștințe generale”.
2. **Schimbă câmpurile.** Rezultatul se recalculează pe loc, iar valorile se păstrează în browser. „Valori inițiale” le resetează.
3. **Folosește butoanele de sub unealtă:**

| Buton | Ce face |
|---|---|
| Foaia de calcul | Intrări, rezultat, limitele modelului și un cod `L1.…` din care oricine reface calculul |
| Caută invers | Fixezi rezultatul dorit; unealta caută valoarea unui câmp |
| Incertitudine | 400 de simulări cu intrările variate; primești intervalul de 90 % |
| Ce contează | Câmpurile ordonate după cât mișcă rezultatul la +10 % |
| Valabilitate | Între ce valori ale fiecărui câmp formula mai dă un rezultat |
| Pune pe raft | Păstrează rezultatul ca să-l pui cu o apăsare în altă unealtă |
| Leagă un câmp | Câmpul ia, la fiecare deschidere, rezultatul proaspăt al altei unelte |
| În jurnal | Trece calculul în jurnal, de unde se poate reface |
| Capsulă de prognoză | Sigilează o prognoză până la o dată și îți măsoară apoi eroarea |
| Ascultă graficul, Grafic braille | Prima curbă a graficului, ca sunet sau ca matrice de puncte braille |
| Motiv muzical | Cifrele rezultatului, cântate pe o gamă pentatonică |

Căutarea inversă, incertitudinea, „Ce contează” și „Valabilitate” apar doar la uneltele cu rezultat numeric și fără simulare aleatoare (33 din 70).

## Secțiunile de sub unelte

- **Misiuni:** cinci probleme care cer mai multe unelte, cu pași bifabili.
- **Axa timpului adânc:** unde se află în timp ceea ce studiază lucrările. Reperele sunt aproximative.
- **Universul tău:** patru valori devin un cod `U1-…` pentru joc; două coduri se pot încrucișa.
- **Pecetea autorului:** ciorna unei scrisori prin care îi ceri autorului unei lucrări să verifice unealta.
- **Ediția:** exportă catalogul ca JSON sau încarcă lista premiilor din alt an.
- **Lanțul viu:** desenul uneltelor legate între ele.
- **Jurnal și capsule:** calculele păstrate și prognozele sigilate.
- **Atelierul de unelte:** scrii o unealtă nouă din câmpuri și o formulă.

### Limbajul atelierului

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Sunt admise `+ - * / ^`, paranteze, `pi`, `e` și funcțiile `sqrt ln log exp sin cos tan abs min max round`. Orice altceva este refuzat. Unealta se trimite ca un cod `A1.…`.

### Decizia în grup

În unealta „Decizie”, fiecare membru își pune ponderile și copiază codul `P1.…`. Cine adună codurile le lipește, câte unul pe rând, și vede criteriul pe care grupul se desparte și dacă dezacordul schimbă câștigătorul.

## Jocul „Universul laurilor”

- Ține degetul sau cursorul pe o lumină și nava se îndreaptă spre ea; merg și tastele săgeți.
- Fiecare strat are o lege de zbor. În stratul Pământului un grafic de corelație arată direcția luminii; în stratul Uneltei nava se balansează ca sarcina unei macarale.
- „După sunet” redă lumina cea mai apropiată în căști: stânga–dreapta după poziție, mai sus sau mai jos după înălțime, tot mai des pe măsură ce se apropie. Modul este experimental.
- Pe ecranul de start poți lipi un cod de univers din LAURI sau o altă ediție a catalogului.
- „Harta cerului” dă constelațiile tale ca SVG, de copiat și tipărit.
- „Universul zilei” pune în câmpul de cod un univers care se schimbă în fiecare zi și e același pentru toți jucătorii.
- Jocul este tradus în cele 27 de limbi ale aplicației; limba aleasă în aplicație se păstrează și aici.

## Tipărirea fișei

În orice unealtă, butonul „Tipărește fișa” trimite la imprimantă (sau la PDF) doar fișa de calcul: fără meniuri, fără celelalte unelte.

## Datele tale

Totul rămâne în stocarea locală a browserului: valori, jurnal, capsule, unelte din atelier, progresul jocului. Nimic nu se trimite nicăieri. Ștergerea datelor site-ului din browser le șterge pe toate.
