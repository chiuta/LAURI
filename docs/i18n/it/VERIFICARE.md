# Stato della verifica

Versione 1.2.0, 11 dicembre 2026.

## Cosa è stato verificato

| Elemento | Come | Risultato |
|---|---|---|
| Tutti i 70 strumenti si avviano | `npm test`, in jsdom | nessun errore |
| I pulsanti comuni sotto gli strumenti | `npm test` | nessun `NaN` o errore |
| Calendario: 15 maggio 1848 (stile nuovo) = 3 maggio (stile vecchio) | `npm test` | corretto |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | confrontato con la pagina «Romanian Braille» e con la tabella liblouis `ro.ctb` | corretto, dopo correzione |
| Criteri di convergenza | confrontati con la pagina della Banca centrale europea | corretto; le eccezioni del trattato non sono modellate |
| Termini: giorni festivi e proroga al primo giorno lavorativo | confrontati con l'art. 269 commi (2) e (4) del Codice di procedura penale | corretto; non si applica alle misure cautelari |
| Navigazione in 27 lingue | `npm test` | tutte le chiavi hanno una traduzione; lo yiddish è visualizzato da destra a sinistra |
| Il gioco si può terminare | pilota automatico, 77 luci | terminato in circa 3,5 minuti di gioco |
| La prima pagina dell'app, uno strumento con la barra dei pulsanti, la schermata iniziale del gioco | viste renderizzate | nessun difetto visibile dopo una correzione |

## Cosa non è stato verificato

- Gli altri 67 strumenti non sono stati confrontati con una fonte. I fattori di riduzione per l'acciaio sono stati cercati e non trovati in una fonte aperta.
- Nessuno strumento è stato verificato dall'autore del lavoro che lo ha ispirato.
- I lavori premiati non sono stati letti.
- Il suono (scale, coro, grafico sonoro, gioco con il suono) non è stato ascoltato.
- La maggior parte delle schermate non è stata vista renderizzata; nulla è stato provato su un telefono reale.
- Le traduzioni nelle 26 lingue diverse dal rumeno sono assistite dall'IA e non sono state riviste da madrelingua. L'affidabilità è minima per il romaní (ortografia con č/š/ž, non quella scolastica della Romania), il tataro di Crimea (ortografia standard, non quella dobrugiana), lo yiddish e il ruteno (forme vicine a Prešov); per albanese, armeno, macedone e serbo i termini specialistici richiedono una verifica. «Monte Carlo» è rimasto in lettere latine anche nelle lingue con alfabeto cirillico.
- I riferimenti sull'asse del tempo sono approssimativi e basati su conoscenze generali.

## Come puoi aiutare

Se sei l'autore di un lavoro premiato o uno specialista di un settore, apri una segnalazione nel repository con il nome dello strumento, cosa è sbagliato e la fonte corretta. Gli strumenti corretti in questo modo ricevono la dicitura «verificato dall'autore», con nome e data.
