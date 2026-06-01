# Dashboard Coltivazioni

Dashboard web demo per il monitoraggio di 2 campi coltivati.

Include una pagina Report per statistiche sensori ed export dati.

## Stack

- HTML
- CSS
- JavaScript vanilla
- JSON locale

## Avvio

Aprire direttamente il file:

```text
index.html
```

La dashboard funziona senza server locale grazie al file:

```text
assets/data/campi-demo.js
```

Il file `assets/data/campi-demo.json` resta disponibile come struttura dati demo pronta per una futura API.

## Funzioni demo

- switch tra Campo 1 e Campo 2
- aggiornamento sensori ogni 5 secondi
- alert automatici su valori fuori soglia
- irrigazione automatica quando l'umidita del suolo raggiunge la soglia minima, con spegnimento quando torna sopra soglia
- toggle manuali ON/OFF per attuatori
- log solo per alert e cambi stato dei toggle manuali o automatici
- memoria del log eventi nel browser tramite `localStorage`
- esportazione del log eventi in formato TXT
- svuotamento manuale del log salvato
- pagina `report.html` per statistiche sensori aggregate
- export CSV dei dati sensori disponibili nello storico locale

## Nota

La dashboard non controlla hardware reale e non invia richieste POST. I dati sono simulati nel file `assets/data/campi-demo.json`.
La memoria del log e lo storico usato dai report restano solo nel browser usato per la demo: non vengono inviati a server esterni.
