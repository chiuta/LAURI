# Guida all'uso

LAURI ha tre pagine: la presentazione (`index.html`), gli strumenti (`app/index.html`) e il gioco (`univers/index.html`). Tutte funzionano senza internet, direttamente dal file.

## Gli strumenti

1. **Scegli uno strumento** dalla griglia a cinque livelli, dalle conversioni alle simulazioni. Sotto il nome vedi il livello e il grado di affidabilità: «confrontato con la fonte» o «da conoscenze generali».
2. **Cambia i campi.** Il risultato si ricalcola subito e i valori restano nel browser. «Valori iniziali» li reimposta.
3. **Usa i pulsanti sotto lo strumento:**

| Pulsante | Cosa fa |
|---|---|
| Foglio di calcolo | Input, risultato, limiti del modello e un codice `L1.…` da cui chiunque può rifare il calcolo |
| Cerca all'indietro | Fissi il risultato voluto; lo strumento cerca il valore di un campo |
| Incertezza | 400 simulazioni con input variati; ottieni l'intervallo al 90 % |
| Cosa conta | I campi ordinati in base a quanto spostano il risultato con +10 % |
| Validità | Tra quali valori di ciascun campo la formula dà ancora un risultato |
| Metti sullo scaffale | Conserva il risultato per inserirlo con un tocco in un altro strumento |
| Collega un campo | A ogni apertura il campo prende il risultato aggiornato di un altro strumento |
| Nel diario | Registra il calcolo nel diario, da cui si può rifare |
| Capsula di previsione | Sigilla una previsione fino a una data e poi misura il tuo errore |
| Ascolta il grafico, Grafico braille | La prima curva del grafico, come suono o come matrice di punti braille |
| Motivo musicale | Le cifre del risultato, suonate su una scala pentatonica |

La ricerca all'indietro, l'incertezza, «Cosa conta» e «Validità» compaiono solo per gli strumenti con risultato numerico e senza simulazione casuale (33 su 70).

## Sezioni sotto gli strumenti

- **Missioni:** cinque problemi che richiedono più strumenti, con passaggi da spuntare.
- **Asse del tempo profondo:** dove si colloca nel tempo ciò che studiano i lavori. I riferimenti sono approssimativi.
- **Il tuo universo:** quattro valori diventano un codice `U1-…` per il gioco; due codici si possono incrociare.
- **Sigillo dell'autore:** la bozza di una lettera con cui chiedi all'autore di un lavoro di verificare lo strumento.
- **Edizione:** esporta il catalogo come JSON o carica l'elenco dei premi di un altro anno.
- **Catena viva:** il disegno degli strumenti collegati tra loro.
- **Diario e capsule:** i calcoli conservati e le previsioni sigillate.
- **Laboratorio degli strumenti:** scrivi un nuovo strumento a partire da campi e da una formula.

### Il linguaggio del laboratorio

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Sono ammessi `+ - * / ^`, le parentesi, `pi`, `e` e le funzioni `sqrt ln log exp sin cos tan abs min max round`. Tutto il resto viene rifiutato. Lo strumento si condivide come codice `A1.…`.

### Decisione di gruppo

Nello strumento «Decisione», ogni membro imposta i propri pesi e copia il codice `P1.…`. Chi raccoglie i codici li incolla uno alla volta e vede il criterio su cui il gruppo si divide e se il disaccordo cambia il vincitore.

## Il gioco «Universul laurilor»

- Tieni il dito o il cursore su una luce e la nave si dirige verso di essa; funzionano anche i tasti freccia.
- Ogni strato ha una sua legge di volo. Nello strato della Terra un grafico di correlazione mostra la direzione della luce; nello strato dello Strumento la nave oscilla come il carico di una gru.
- «Con il suono» riproduce in cuffia la luce più vicina: sinistra–destra in base alla posizione, più acuto o più grave in base all'altezza, sempre più spesso man mano che ci si avvicina. Questa modalità è sperimentale.
- Nella schermata iniziale puoi incollare un codice di universo di LAURI o un'altra edizione del catalogo.
- «Mappa del cielo» fornisce le tue costellazioni come SVG, da copiare e stampare.

## I tuoi dati

Tutto resta nella memoria locale del browser: valori, diario, capsule, strumenti del laboratorio, progressi del gioco. Nulla viene inviato da nessuna parte. Cancellare i dati del sito dal browser li elimina tutti.
