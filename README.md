<div align="center">

# Dashboard Coltivazioni

Dashboard web demo per monitorare 2 campi coltivati, leggere sensori simulati, gestire comandi manuali e consultare report esportabili.

[Demo online](https://gianmaria9029.github.io/dashboard-coltivazioni/) · [Report](https://gianmaria9029.github.io/dashboard-coltivazioni/report.html)

</div>

---

## Panoramica

Il progetto e' una demo front-end per una cooperativa agricola. Mostra una dashboard di controllo locale con valori sensore aggiornati ogni 5 secondi e una pagina report per consultare statistiche aggregate ed esportare dati in CSV.

Non usa backend, database, login o richieste POST. Tutto gira nel browser.

## Funzionalita

| Area | Descrizione |
| --- | --- |
| Dashboard | Visualizzazione live di Campo 1 e Campo 2 |
| Sensori | Temperatura aria, umidita aria, umidita suolo, luce e pH suolo |
| Alert | Controllo automatico dei valori fuori soglia |
| Comandi | Toggle manuali ON/OFF per irrigazione, ventilazione e ombreggiatura |
| Automazioni demo | Irrigazione automatica in base alla soglia di umidita suolo |
| Log eventi | Storico locale degli eventi principali con export TXT |
| Report | Statistiche sensori aggregate per data e campo |
| Export dati | Download CSV dei dati disponibili nello storico locale |

## Stack

- HTML
- CSS
- JavaScript vanilla
- Dati demo locali
- `localStorage` per log e storico report

## Struttura progetto

```text
Dashboard_coltivazioni/
|
|-- index.html
|-- report.html
|-- README.md
|-- brief.md
|-- AGENTS.md
|-- assets/
|   |-- css/
|   |   `-- style.css
|   |-- data/
|   |   |-- campi-demo.json
|   |   `-- campi-demo.js
|   |-- img/
|   `-- js/
|       |-- app.js
|       `-- report.js
```

## Avvio locale

Puoi aprire direttamente:

```text
index.html
```

La demo funziona anche senza server locale grazie a:

```text
assets/data/campi-demo.js
```

Per servire il progetto via HTTP, come avviene su GitHub Pages, puoi usare un server locale:

```bash
python -m http.server 8000
```

Poi apri:

```text
http://localhost:8000
```

## Dati demo

I dati dei campi sono mantenuti in formato JSON in:

```text
assets/data/campi-demo.json
```

Per consentire l'apertura diretta del file HTML dal browser, le pagine caricano anche una copia JavaScript:

```text
assets/data/campi-demo.js
```

Nella versione attuale la dashboard usa prima la copia JavaScript, poi puo' usare il JSON come fallback tramite `fetch()`. Se vengono modificati i dati demo, i due file devono restare allineati.

## Report ed export

La pagina `report.html` legge lo storico salvato nel browser dalla dashboard.

Per vedere dati nel report:

1. apri la dashboard
2. lascia passare almeno un aggiornamento automatico
3. vai alla pagina Report
4. seleziona data e campo
5. esporta il CSV se sono presenti dati

Lo storico e il log restano solo nel browser usato per la demo.

## Note importanti

- La dashboard non controlla hardware reale.
- I dati dei sensori sono simulati.
- Non vengono inviati dati a server esterni.
- Il report non e' un archivio permanente: usa solo `localStorage`.
- Il progetto e' pensato per essere semplice da leggere, spiegare e modificare.

## Deploy

Il progetto e' pubblicato con GitHub Pages:

```text
https://gianmaria9029.github.io/dashboard-coltivazioni/
```

Essendo un sito statico, non richiede build o installazione di dipendenze.

## Autore

Gianmaria Gori · [Portfolio professionale](https://gianmaria.dev/)
