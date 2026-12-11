# CHANGELOG

Format: SemVer (MAJOR.MINOR.PATCH).

## 1.6.0 — 2026-12-11
- **Fișă de tipărit:** butonul „Tipărește fișa” (în toate cele 27 de limbi) tipărește doar unealta deschisă, pe o singură pagină, fără meniu și fără butoane.
- **Universul zilei:** butonul din ecranul de început al jocului completează un cod de univers care se schimbă în fiecare zi, la fel pentru toți jucătorii.
- **Robustețe:** câmpurile goale sau valorile fără sens nu mai afișează NaN, undefined sau Infinity; unealta spune că rezultatul nu se poate calcula. Galois limitează înălțimea H la 10⁶. Test nou `tests/fuzz.mjs` (6 feluri de valori extreme în fiecare dintre cele 69 de unelte, fără Galois), inclus în `npm test`.
- Nota din aplicație despre limbă spune acum adevărul: conținutul uneltelor este tradus, doar textele calculate rămân în română.

## 1.5.0 — 2026-12-11
- Jocul „Universul laurilor" este tradus în toate cele 27 de limbi: interfața, textele din canvas, metaforele lucrărilor, jurnalul și cele patru fragmente cu formatare. Alegerea limbii se face din ecranul de început și se împarte cu aplicația (`lauri.lang`). Titlurile, autorii și premiile celor 77 de lucrări rămân cum sunt în lista oficială.
- Dicționarele sunt în `i18n/gt/`, injectate cu `tools/build-gt.mjs`; omoglifele amestecate au fost corectate cu `tools/fix-homoglyphs.py`. Traducerile în limbile minoritare nu au fost revizuite de vorbitori nativi.

## 1.4.0 — 2026-12-11
- Conținutul celor 70 de unelte este tradus în toate cele 27 de limbi (în plus față de 1.3.0: ucraineană, romani, turcă, tătară crimeeană, rusă, sârbă, slovacă, bulgară, croată, greacă, idiș, cehă, poloneză, armeană, rusină, albaneză, macedoneană, esperanto, latină). Dicționarele sunt în `i18n/ct/`, aplicate cu `tools/build-ct.mjs`; omoglifele amestecate se corectează cu `tools/fix-homoglyphs.py`.
- Textele calculate în timpul folosirii (numere în propoziții) și jocul rămân în română. Traducerile în limbile minoritare nu au fost revizuite de vorbitori nativi.

## 1.3.0 — 2026-12-11
- Conținutul celor 70 de unelte (câmpuri, butoane, explicații, rezultate fixe) este tradus în engleză, franceză, italiană, spaniolă, portugheză, germană și maghiară (`i18n/ct/`, generat cu `tools/build-ct.mjs`). Textele cu valori calculate rămân în română; jocul rămâne în română.
- Traducerea se face la afișare, cu potrivire exactă de text; nu schimbă logica uneltelor.

## 1.2.0 — 2026-12-11

- **Conformitate cu hub-ul chiuta.ro:** kitul fff 1.8.2 (module core, store, dialog, view, a11y, label, bundle) în toate cele trei pagini: dialogul „Transparență” (clic pe versiune), copie de siguranță `.fff.json`, CSP strict (`default-src 'none'`, `connect-src 'none'`, scripturi doar cu hash).
- Aplicație instalabilă și offline: `manifest.webmanifest`, `sw.js`, pictograme; `app.json` generat de kit.
- Sintaxă coborâtă la ES2017 (Chrome 55, Firefox 52, Safari 10.1); uneltele care cer BigInt (Galois, Hall) afișează un mesaj pe browserele fără BigInt.
- **Documentație în 27 de limbi:** README în toate cele 27 de limbi, iar ghidul de folosire și starea verificării în 26 (`docs/i18n/<cod>/`), plus româna. Traducerile sunt asistate de IA, nerevăzute de vorbitori nativi (încredere scăzută: rmy, crh, yi, rue). `docs/UNELTE.md` rămâne doar în română.
- **Chei de stocare redenumite** din `lauri-*` în `lauri.*`; datele existente se mută automat la prima deschidere.

## 1.1.0 — 2026-12-11

- **27 de limbi:** navigarea, numele și descrierile celor 70 de unelte și pagina de prezentare sunt acum în toate cele 27 de limbi ale portofoliului (registrul `data/limbi.json` din hub), inclusiv idiș, cu scriere de la dreapta la stânga. Traducerile sunt asistate de IA și nu au fost revăzute de vorbitori nativi; pentru romani, tătară crimeeană, idiș și rutenă încrederea este scăzută.
- Traducerile stau în `i18n/<cod>.json`, se verifică cu `node tools/check-i18n.mjs` și se pun în pagini cu `node tools/build-i18n.mjs`.
- Conținutul din interiorul uneltelor și jocul rămân în română. README-urile rămân în cele 8 limbi de bază.
- `<meta name="application-version">` și `<meta name="last-updated">` în toate cele trei pagini, pentru catalogul hub-ului.
- `docs/HUB.md`: pachetul pentru cardul din chiuta.ro (card, fișă în 8 limbi, relații propuse).

## 1.0.0 — 2026-12-11

Prima versiune publică.

- **LAURI (`app/`):** catalogul celor 77 de lucrări premiate de Academia Română pentru anul 2024 și 70 de unelte pe cinci niveluri.
- **Sub fiecare unealtă:** foaie de calcul cu cod, căutare inversă, incertitudine Monte Carlo, „Ce contează”, valabilitate, raft, fire între unelte, jurnal, capsule de prognoză, grafic sonor și braille.
- **Secțiuni:** misiuni, axa timpului adânc, cod de univers, pecetea autorului, ediția, lanțul viu, jurnal, atelierul de unelte.
- **Decizie:** SAW, TOPSIS, VIKOR, COPRAS, harta dezacordului într-un grup și proba oarbă a metodelor.
- **Universul laurilor (`univers/`):** zbor prin 14 straturi, cod de univers, joc după sunet (experimental), pendul real în stratul Uneltei, corelație de semnale în stratul Pământului, harta cerului în SVG, ediții noi ale catalogului.
- **Limbi:** navigarea și numele uneltelor în română, engleză, franceză, italiană, spaniolă, portugheză, germană și maghiară; conținutul uneltelor doar în română.
- **Corectat înainte de lansare:** unealta braille scria greșit ă, â și ț; acum ă = 16, â = 126, ț = 246, după două surse.
- **Pagină de prezentare** în opt limbi, documentație și test de fum (`npm test`).
