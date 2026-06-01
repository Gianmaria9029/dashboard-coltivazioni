// Copia JavaScript dei dati demo.
// Serve per aprire index.html direttamente da browser senza server locale.
window.CAMPI_DEMO_DATA = {
  "campi": [
    {
      "id": "campo_1",
      "nome": "Campo 1",
      "coltura": "Pomodori",
      "sensori": {
        "temperatura": [24.1, 24.4, 25.0, 25.6, 26.1, 27.0, 28.2, 29.0, 28.5, 27.8],
        "umidita_aria": [62, 61, 60, 59, 58, 57, 56, 58, 60, 61],
        "umidita_suolo": [22, 21, 40, 38, 35, 31, 28, 24, 34, 41],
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
    },
    {
      "id": "campo_2",
      "nome": "Campo 2",
      "coltura": "Zucchine",
      "sensori": {
        "temperatura": [21.8, 22.1, 22.7, 23.4, 24.0, 25.2, 26.0, 36.2, 25.7, 24.8],
        "umidita_aria": [68, 67, 66, 64, 63, 61, 60, 59, 62, 65],
        "umidita_suolo": [52, 50, 48, 46, 44, 40, 36, 33, 31, 29],
        "luce": [300, 430, 580, 700, 810, 870, 920, 850, 610, 410],
        "ph_suolo": [6.8, 6.8, 6.7, 6.7, 6.6, 6.6, 6.5, 6.4, 6.4, 6.5]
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
};
