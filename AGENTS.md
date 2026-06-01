# AGENTS.md - Istruzioni operative per sviluppo dashboard

## Ruolo dell'agente

Agisci come developer front-end esperto.

Devi creare una dashboard web semplice, leggibile e funzionante per il monitoraggio demo di 2 campi coltivati.

Priorità:

1. semplicità
2. leggibilità
3. codice pulito
4. struttura pronta per future API reali
5. nessuna complessità inutile

## Regole generali

- Usa solo HTML, CSS e JavaScript vanilla.
- Non usare React, Vue, Angular o altri framework.
- Non usare librerie esterne se non strettamente necessario.
- Non creare backend.
- Non creare database.
- Non aggiungere login.
- Non modificare l'obiettivo del progetto.
- Mantieni la dashboard principale in `index.html`.
- La pagina `report.html` e' parte ufficiale del progetto: serve per statistiche sensori ed export dati.
- Se manca un dato, usa un'ipotesi minima e dichiarala nei commenti del codice.

## File da creare

Crea questa struttura:

```text
Dashboard_coltivazioni/
│
├── index.html
├── report.html
├── brief.md
├── AGENTS.md
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── app.js
│   │   └── report.js
│   └── data/
│       └── campi-demo.json
│
└── README.md
```

## Comportamento richiesto

La dashboard deve:

1. caricare i dati da `assets/data/campi-demo.json`
2. mostrare di default il Campo 1
3. permettere lo switch tra Campo 1 e Campo 2
4. aggiornare i valori dei sensori ogni 5 secondi
5. leggere i valori da array di 10 elementi per ogni sensore
6. ripartire dal primo valore quando arriva alla fine dell'array
7. controllare le soglie a ogni aggiornamento
8. mostrare alert se i valori sono fuori scala
9. permettere toggle manuali ON/OFF
10. scrivere gli eventi principali nel log
11. salvare uno storico locale minimo dei valori sensori utile alla pagina report

La pagina report deve:

1. leggere lo storico locale prodotto dalla dashboard
2. mostrare statistiche sensori semplici e leggibili
3. filtrare i dati almeno per campo e data
4. permettere export dei dati in formato CSV
5. restare front-end only, senza backend e senza database

## Struttura dati richiesta

Il file `campi-demo.json` deve contenere:

- array `campi`
- ogni campo deve avere:
  - `id`
  - `nome`
  - `coltura`
  - `sensori`
  - `soglie`
  - `attuatori`

Ogni sensore deve avere un array di 10 valori.

Esempio struttura:

```json
{
  "campi": [
    {
      "id": "campo_1",
      "nome": "Campo 1",
      "coltura": "Pomodori",
      "sensori": {
        "temperatura": [24.1, 24.4, 25.0, 25.6, 26.1, 27.0, 28.2, 29.0, 28.5, 27.8],
        "umidita_aria": [62, 61, 60, 59, 58, 57, 56, 58, 60, 61],
        "umidita_suolo": [44, 42, 40, 38, 35, 31, 28, 26, 34, 41],
        "luce": [420, 520, 650, 760, 840, 910, 880, 720, 560, 390],
        "ph_suolo": [6.5, 6.5, 6.4, 6.4, 6.3, 6.3, 6.4, 6.5, 6.6, 6.5]
      },
      "soglie": {
        "temperatura": { "min": 10, "max": 35 },
        "umidita_aria": { "min": 30, "max": 85 },
        "umidita_suolo": { "min": 25, "max": 75 },
        "luce": { "min": 200, "max": 900 },
        "ph_suolo": { "min": 5.5, "max": 7.5 }
      },
      "attuatori": {
        "irrigazione": false,
        "ventilazione": false,
        "ombreggiatura": false
      }
    }
  ]
}
```

## Funzioni JavaScript richieste

Implementa almeno queste funzioni in `app.js`:

```js
loadData()
renderCampo()
updateSensorValues()
checkAlerts()
switchCampo()
toggleActuator()
writeLog()
formatTime()
```

## Layout HTML richiesto

La pagina deve contenere sezioni chiare:

```text
Header
Switch campi
Info campo attivo
Card sensori
Area alert
Comandi manuali
Log eventi
```

La pagina `report.html` deve contenere sezioni chiare:

```text
Header report
Filtri report
Riepilogo statistiche
Tabella dati sensori
Comando export CSV
```

## Requisiti UI

La UI deve essere molto leggibile.

Usa:

- card grandi
- valori numerici evidenti
- etichette chiare
- stati visivi chiari
- alert evidenti
- bottoni grandi
- layout ordinato

Colori consigliati:

```text
Verde: stato OK
Giallo/Arancione: attenzione
Rosso: allarme
Blu/Grigio: struttura dashboard
Bianco: sfondo card
```

## Regole sugli alert

Gli alert devono essere generati confrontando valore corrente e soglia.

Se il valore è sotto il minimo:

```text
Parametro troppo basso
```

Se il valore è sopra il massimo:

```text
Parametro troppo alto
```

Se tutti i valori sono nella norma:

```text
Nessun alert attivo
```

## Regole sui comandi manuali

I comandi manuali devono essere pulsanti toggle.

Quando cliccati:

- cambiano stato ON/OFF
- cambiano aspetto grafico
- aggiornano il testo
- scrivono una riga nel log eventi

Esempio:

```text
10:44 - Irrigazione attivata manualmente su Campo 1
```

## Vincoli importanti

Non simulare hardware reale.

Non inviare richieste POST.

Non promettere integrazione con sensori reali nella prima versione.

Prepara solo il codice in modo che l'integrazione futura sia semplice.

## Qualità codice

Il codice deve essere:

- chiaro
- commentato dove serve
- diviso in funzioni piccole
- facile da spiegare durante una lezione
- modificabile da uno studente o docente

Evita soluzioni troppo astratte.

## Output atteso

Alla fine devono esistere:

- `index.html`
- `report.html`
- `assets/css/style.css`
- `assets/js/app.js`
- `assets/js/report.js`
- `assets/data/campi-demo.json`
- `README.md`

Il progetto deve essere apribile da browser.

Nota tecnica: se `fetch()` su file JSON locale crea problemi aprendo direttamente `index.html`, usare un server locale semplice, per esempio:

```bash
python -m http.server 8000
```

Poi aprire:

```text
http://localhost:8000
```

## Criterio di completamento

Il progetto è completo quando:

- la dashboard si apre
- Campo 1 viene mostrato
- lo switch Campo 1 / Campo 2 funziona
- i dati cambiano ogni 5 secondi
- gli alert compaiono quando i valori sono fuori soglia
- i bottoni ON/OFF funzionano
- il log eventi viene aggiornato
- la pagina report mostra statistiche sensori dai dati locali
- l'export CSV della pagina report funziona
- il codice resta semplice e leggibile
