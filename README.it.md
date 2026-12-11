# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · **Italiano** · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versione:** 1.2.0 · **Ultimo aggiornamento:** 2026-12-11

**Stato:** prima versione pubblica; gli strumenti non sono stati rivisti da specialisti · **Offline:** completo (ogni applicazione è un solo file HTML e funziona da `file://`)

**Online:** [presentazione](https://chiuta.github.io/LAURI/) · [strumenti](https://chiuta.github.io/LAURI/app/) · [gioco](https://chiuta.github.io/LAURI/univers/)

**I premi 2024 dell'Accademia Romena, diventati strumenti. E un universo.**

77 opere premiate, 70 strumenti interattivi su cinque livelli e un gioco in cui ogni opera aggiunge uno strato all'universo. Due applicazioni di un solo file ciascuna, offline, senza account.

Navigazione e nomi degli strumenti: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Contenuto degli strumenti (campi, risultati, spiegazioni) e il gioco: **in tutte le 27 lingue**; solo i testi calcolati mentre usi uno strumento (numeri all'interno delle frasi) restano **in romeno**.

## Che cosa contiene

- **LAURI (`app/`)**: il catalogo delle 77 opere, con ricerca e filtri per sezione, e 70 strumenti ordinati dalle conversioni alle simulazioni e all'apprendimento per rinforzo.
- **Sotto ogni strumento**: foglio di calcolo con un codice riproducibile, ricerca inversa, incertezza Monte Carlo, sensibilità, validità, diario, capsule di previsione, grafici come suono o braille.
- **Tra gli strumenti**: cinque missioni, uno scaffale di valori, collegamenti vivi ricalcolati lungo una catena e un laboratorio per definire il proprio strumento da una formula.
- **Decisione di gruppo**: SAW, TOPSIS, VIKOR e COPRAS fianco a fianco, la mappa del disaccordo e una prova alla cieca dei metodi.
- **Universul laurilor (`univers/`)**: un volo contemplativo attraverso 14 strati; ogni opera raccolta aggiunge stelle, un pianeta, vita, città, aurore. Un «codice di universo» dagli strumenti cambia le costanti del gioco. Modalità sperimentale di gioco a suono.

## Limiti dichiarati

- Gli strumenti sono modelli didattici semplificati, ispirati al tema o al genere di ogni opera. Non riproducono le opere, che non sono state lette.
- Solo 3 strumenti su 70 sono stati confrontati con una fonte (criteri di convergenza, termini processuali, braille romeno); nessuno è stato verificato dall'autore dell'opera. Ogni strumento mostra il suo livello di fiducia.
- Lo strumento braille scriveva male ă, â e ț nelle versioni di lavoro; è stato corretto su due fonti prima della 1.0.0.
- Provato aprendo automaticamente ogni strumento e con un pilota automatico del gioco; solo poche schermate sono state viste renderizzate e il suono non è stato ascoltato.
- Non è consulenza medica, legale, finanziaria o ingegneristica.

## Uso

Apri `index.html` (presentazione), `app/index.html` (strumenti) o `univers/index.html` (gioco) in un browser moderno. Non si installa né si invia nulla; i valori restano nella memoria locale del browser.

## Test

`npm install && npm test` apre ogni strumento in jsdom e verifica alcuni risultati noti (Node 24 o successivo).

## Documentazione

[Guida](docs/i18n/it/GHID.md) · [Elenco degli strumenti e delle opere](docs/UNELTE.md) · [Stato della verifica](docs/i18n/it/VERIFICARE.md) · [Cronologia](CHANGELOG.md) (in romeno).

## Fonte dell'elenco

Il comunicato dell'Accademia Romena sui premi per il 2024, conferiti il 9 e 10 dicembre 2026. I premi «non assegnati» sono omessi.

## Licenza

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
