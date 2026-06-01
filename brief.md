# Brief progetto - Dashboard Coltivazioni

## Obiettivo

Creare una dashboard web demo per la gestione di 2 campi coltivati di una cooperativa agricola.

La demo deve funzionare in rete locale o direttamente da browser, senza backend obbligatorio nella prima versione.

Il progetto simula sensori agricoli tramite dati pregenerati realistici salvati in un file JSON separato.

## Tipo di progetto

Applicazione web front-end composta da:

- `index.html`: dashboard principale di monitoraggio
- `report.html`: pagina report per statistiche sensori ed export dati

Stack richiesto:

- HTML
- CSS
- JavaScript vanilla
- JSON locale per i dati demo

Non usare framework come React, Vue, Angular o librerie esterne, salvo richiesta esplicita.

## Struttura progetto consigliata

```text
Dashboard_coltivazioni/
|
|-- index.html
|-- report.html
|-- brief.md
|-- AGENTS.md
|-- assets/
|   |-- css/
|   |   `-- style.css
|   |-- js/
|   |   |-- app.js
|   |   `-- report.js
|   `-- data/
|       `-- campi-demo.json
|
`-- README.md
```

## Requisiti principali

La dashboard deve contenere:

1. Header principale
2. Switch in alto per passare da Campo 1 a Campo 2
3. Card leggibili per i valori dei sensori
4. Area alert per valori fuori soglia
5. Comandi manuali ON/OFF
6. Log eventi
7. Aggiornamento automatico dei dati ogni 5 secondi
8. Collegamento alla pagina Report

La pagina report deve contenere:

1. Filtri per data e campo
2. Riepilogo statistiche sensori
3. Tabella con dati aggregati
4. Export CSV
5. Messaggi chiari quando non sono presenti dati

## Campi da gestire

Sono previsti 2 campi:

- Campo 1
- Campo 2

Ogni campo deve avere dati separati, soglie separate e stato attuatori separato.

## Sensori previsti

Sensori minimi:

- Temperatura aria, in gradi Celsius
- Umidita aria, in percentuale
- Umidita suolo, in percentuale
- Intensita luminosa, in lux
- pH suolo

I valori devono essere realistici ma simulati.

## Dati dinamici simulati

I dati non devono essere singoli valori statici.

Ogni sensore deve avere un vettore di 10 valori.

Esempio:

```json
"temperatura": [24.1, 24.4, 25.0, 25.6, 26.1, 27.0, 28.2, 29.0, 28.5, 27.8]
```

La dashboard deve:

1. leggere il primo valore
2. aggiornare la UI
3. aspettare 5 secondi
4. passare al valore successivo
5. arrivata al decimo valore, ripartire dal primo

## Alert

A ogni aggiornamento la dashboard deve controllare se i valori sono fuori soglia.

Esempio soglie demo:

```text
Temperatura aria: min 10, max 35
Umidita aria: min 30, max 85
Umidita suolo: min 25, max 75
Luce: min 200, max 900
pH suolo: min 5.5, max 7.5
```

Se un valore supera le soglie, mostrare un alert leggibile.

Esempi:

```text
ATTENZIONE: umidita suolo bassa. Possibile necessita di irrigazione.
ATTENZIONE: temperatura alta. Rischio stress termico.
ATTENZIONE: luce troppo intensa. Valutare ombreggiatura.
```

## Comandi manuali

La dashboard deve avere interruttori manuali per:

- Irrigazione
- Ventilazione
- Ombreggiatura

Nella demo questi pulsanti modificano solo lo stato visivo e scrivono nel log eventi.

Non devono comandare hardware reale.

## Log eventi

Il log deve mostrare eventi come:

- cambio campo visualizzato
- aggiornamento dati
- attivazione/disattivazione irrigazione
- alert generati

Esempio:

```text
10:42 - Campo 1 selezionato
10:43 - Irrigazione attivata manualmente
10:44 - Alert: umidita suolo bassa
```

## Report ed export dati

La pagina `report.html` e' parte fondamentale della demo.

Deve usare dati salvati localmente dal browser durante l'uso della dashboard, senza backend e senza database.

Obiettivi della pagina report:

- mostrare statistiche semplici sui sensori
- permettere il filtro per campo e data
- mostrare una tabella leggibile dei dati aggregati
- esportare i dati disponibili in formato CSV

Lo storico locale serve solo per la demo. Non deve essere presentato come archivio definitivo o integrazione con sensori reali.

## Priorita grafica

La priorita assoluta e' la leggibilita.

Linee guida:

- numeri grandi
- card chiare
- contrasto alto
- layout ordinato
- pochi effetti decorativi
- dashboard utilizzabile anche da persone non tecniche
- colori di stato chiari: verde OK, giallo attenzione, rosso allarme

## Responsive

La dashboard e la pagina report devono funzionare bene almeno su:

- desktop
- notebook
- tablet

Su mobile non e' priorita assoluta, ma il layout non deve rompersi.

## Cosa NON fare nella prima versione

Non implementare:

- database
- login
- autenticazione
- backend
- grafici complessi non necessari alla demo
- notifiche email
- notifiche SMS
- multiutente
- salvataggio persistente dei comandi

## Obiettivo della demo

La demo deve servire per mostrare:

- come una cooperativa agricola potrebbe controllare 2 campi
- come leggere valori da sensori
- come reagire ad alert automatici
- come simulare comandi manuali
- come esportare dati e leggere statistiche sensori basilari
- come preparare il progetto per future API reali

## Futuro collegamento ad API reali

La struttura deve permettere in futuro di sostituire:

```js
fetch("assets/data/campi-demo.json")
```

con una chiamata API reale, per esempio:

```js
fetch("http://192.168.1.50/api/campi")
```

Per questo motivo la struttura JSON demo deve essere ordinata e simile a una possibile risposta API reale.

## Livello di certezza

Dati verificati dal brief utente:

- 2 campi
- dashboard web
- rete locale
- pagina report per export dati e statistiche sensori
- dati sensori simulati
- valori dinamici tramite array
- aggiornamento ogni 5 secondi
- alert fuori scala
- bottoni manuali

Ipotesi tecnica adottata:

- uso di HTML, CSS, JavaScript vanilla e JSON locale
- assenza di backend nella prima versione
- uso di `localStorage` solo per storico demo e log locale
- soglie demo generiche non tarate su colture reali
