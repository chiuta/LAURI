# Pachet pentru cardul din chiuta.ro

Cardul LAURI **nu este încă în hub**. Acest fișier conține tot ce trebuie lipit în `chiuta/chiuta.github.io`, plus motivele pentru care pasul nu a fost făcut automat.

## De ce nu a fost adăugat automat

1. `node tools/sync-catalog.mjs --root <rădăcină>` cere clonele tuturor aplicațiilor din portofoliu. Rulat doar cu hub-ul și LAURI, raportează 132 de probleme pentru depozitele care lipsesc, deci versiunile, hash-urile CSP, `sw.js`, relațiile și fixturile nu pot fi regenerate corect.
2. LAURI nu îndeplinește regulile din `docs/GHID-AUTORI.md` § 0:

| Regulă | Starea LAURI |
|---|---|
| Un singur fișier, offline cu service worker și manifest | trei pagini, fără service worker și fără manifest |
| CSP strict cu hash-uri | fără CSP |
| Opt limbi la același nivel | navigare și nume în 27 de limbi; conținutul uneltelor doar în română |
| axe-core, 0 violări | nerulat |
| Chei de stocare prefixate cu slug-ul | da (`lauri-…`) |
| Sintaxă ES2017 | nu: codul folosește `?.` și `??` |
| Kitul fff (dialogul „Transparență”, copie de siguranță) | neaplicat |

Până la aducerea în kit, cardul poate fi adăugat doar ca excepție declarată de autor.

## Cardul (în `index.html`, secțiunea „știință”)

```html
<div class="app-card" data-cat="stiinta" data-langs="en,ro,fr,it,es,pt,de,hu,uk,rmy,tr,crh,ru,sr,sk,bg,hr,el,yi,cs,pl,hy,rue,sq,mk,eo,la" data-off="no" data-status="stable" data-plat="web" data-q="lauri premiile academiei române pentru 2024, făcute unelte: 70 de unelte interactive pentru 77 de lucrări premiate, de la conversii la simulări, și jocul universul laurilor. modele didactice simplificate, necomparate cu surse în cea mai mare parte. știință premii educație"><div class="card-icon"><canvas data-name="LAURI"></canvas></div><div class="card-body"><div class="card-top"><h3 class="card-name" lang="ro" data-c="apps|LAURI|title">LAURI</h3><span class="card-lang lang-default" lang="ro" data-c="apps|LAURI|tags|0">premii academice</span></div><div class="card-desc" lang="ro" data-c="apps|LAURI|line" title="Premiile Academiei Române pentru 2024, făcute unelte: 70 de unelte interactive pentru 77 de lucrări premiate, pe cinci niveluri, cu căutare inversă, incertitudine, jurnal și atelier, plus jocul „Universul laurilor”. Modele didactice simplificate; doar 3 unelte au fost comparate cu o sursă.">Ce poți face azi cu cercetările premiate de Academia Română? 70 de unelte, de la o conversie la o macara care învață singură, și un joc în care fiecare lucrare adaugă un strat universului. Modele didactice simplificate.</div><div class="card-links"><a class="card-link live-link" href="https://lauri.chiuta.ro/" target="_blank" rel="noopener noreferrer" aria-label="Deschide — LAURI" data-c="misc|open" data-al="LAURI">Deschide</a><a class="card-link" href="https://github.com/chiuta/LAURI#readme" target="_blank" rel="noopener noreferrer" aria-label="README — LAURI">README</a><span class="card-ver" data-ver="1.1.0" data-upd="2026-12-11">v1.1.0</span></div></div></div>
```

`data-off="no"` este corect cât timp nu există service worker. Linkul „Deschide” folosește `lauri.chiuta.ro`, după fișierul `CNAME` din depozit; `sync-catalog` îl va aduce la forma canonică.

## Intrarea din `data/catalog-meta.json` → `apps`

```json
{
  "LAURI": {
    "line": "Premiile Academiei Române pentru 2024, făcute unelte: 70 de unelte interactive și un joc. Modele didactice simplificate.",
    "coverage": {
      "langs": [
        "en",
        "ro",
        "fr",
        "it",
        "es",
        "pt",
        "de",
        "hu",
        "uk",
        "rmy",
        "tr",
        "crh",
        "ru",
        "sr",
        "sk",
        "bg",
        "hr",
        "el",
        "yi",
        "cs",
        "pl",
        "hy",
        "rue",
        "sq",
        "mk",
        "eo",
        "la"
      ],
      "platform": "web"
    },
    "fisa": {
      "ro": {
        "limite": "Uneltele sunt modele didactice simplificate, inspirate de tema sau de genul fiecărei lucrări. Nu reproduc lucrările, care nu au fost citite. Doar 3 unelte din 70 au fost comparate cu o sursă (criteriile de convergență, termenele procedurale, braille-ul românesc); niciuna nu a fost verificată de autorul lucrării. Fiecare unealtă își arată treapta de încredere."
      },
      "en": {
        "limite": "The tools are simplified teaching models inspired by the theme or genre of each work. They do not reproduce the works, which were not read. Only 3 of 70 tools were compared with a source (convergence criteria, procedural time limits, Romanian braille); none was checked by the author of the work. Every tool shows its trust level."
      },
      "fr": {
        "limite": "Les outils sont des modèles didactiques simplifiés, inspirés du thème ou du genre de chaque travail. Ils ne reproduisent pas les travaux, qui n'ont pas été lus. Seuls 3 outils sur 70 ont été comparés à une source (critères de convergence, délais de procédure, braille roumain) ; aucun n'a été vérifié par l'auteur du travail. Chaque outil affiche son niveau de confiance."
      },
      "it": {
        "limite": "Gli strumenti sono modelli didattici semplificati, ispirati al tema o al genere di ogni opera. Non riproducono le opere, che non sono state lette. Solo 3 strumenti su 70 sono stati confrontati con una fonte (criteri di convergenza, termini processuali, braille romeno); nessuno è stato verificato dall'autore dell'opera. Ogni strumento mostra il suo livello di fiducia."
      },
      "es": {
        "limite": "Las herramientas son modelos didácticos simplificados, inspirados en el tema o el género de cada obra. No reproducen las obras, que no se han leído. Solo 3 de las 70 herramientas se compararon con una fuente (criterios de convergencia, plazos procesales, braille rumano); ninguna fue verificada por el autor de la obra. Cada herramienta muestra su nivel de confianza."
      },
      "pt": {
        "limite": "As ferramentas são modelos didáticos simplificados, inspirados no tema ou no género de cada obra. Não reproduzem as obras, que não foram lidas. Apenas 3 das 70 ferramentas foram comparadas com uma fonte (critérios de convergência, prazos processuais, braille romeno); nenhuma foi verificada pelo autor da obra. Cada ferramenta mostra o seu nível de confiança."
      },
      "de": {
        "limite": "Die Werkzeuge sind vereinfachte Lehrmodelle, angeregt vom Thema oder der Gattung jeder Arbeit. Sie geben die Arbeiten nicht wieder; diese wurden nicht gelesen. Nur 3 von 70 Werkzeugen wurden mit einer Quelle verglichen (Konvergenzkriterien, Verfahrensfristen, rumänische Brailleschrift); keines wurde vom Autor der Arbeit geprüft. Jedes Werkzeug zeigt seine Vertrauensstufe."
      },
      "hu": {
        "limite": "Az eszközök egyszerűsített oktatási modellek, amelyeket az egyes munkák témája vagy műfaja ihletett. Nem adják vissza a munkákat, amelyeket nem olvastunk el. A 70 eszközből csak 3-at vetettünk össze forrással (konvergenciakritériumok, eljárási határidők, román Braille-írás); egyiket sem ellenőrizte a munka szerzője. Minden eszköz megmutatja a megbízhatósági szintjét."
      }
    }
  }
}
```

## Relații propuse (`extraRelations`), cu motiv

```json
[
  [
    "LAURI",
    "ATINGERE",
    "amândouă redau text în braille românesc; LAURI pentru etichete scurte de hartă, ATINGERE pentru cărți întregi"
  ],
  [
    "LAURI",
    "calendarium",
    "amândouă convertesc date între calendarul iulian și cel gregorian; calendarium acoperă unsprezece calendare"
  ],
  [
    "LAURI",
    "orarium",
    "amândouă pun sub fiecare rezultat limitele modelului și o foaie de calcul care se poate reface"
  ],
  [
    "LAURI",
    "proiector-fara-frontiere",
    "unealta „Clasă” din LAURI adună de mână măsurătorile unui grup, lucru pe care proiectorul îl face direct de pe telefoane"
  ]
]
```

## Pașii rămași, în hub

```
node tools/sync-catalog.mjs --root <rădăcina cu toate depozitele>
node tools/sync-catalog.mjs --root <…> --check
node fff-kit/build.mjs fixcsp index.html
node tools/transparenta.mjs health && node tools/transparenta.mjs build && node tools/transparenta.mjs --check
node tools/make-fixtures.mjs --root <…> && node tools/make-fixtures.mjs --check
node tests/relations.test.mjs && node tests/retro.test.mjs
```

Textele cardului în cele 19 limbi ale minorităților (`data/hub-i18n/<cod>.json`) nu sunt scrise; titlul și descrierea scurtă se pot lua din `i18n/<cod>.json` → `site.tag` și `site.lead`.
