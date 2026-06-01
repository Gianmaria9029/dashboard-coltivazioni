const DATA_URL = "assets/data/campi-demo.json";
const UPDATE_INTERVAL_MS = 5000;
const MAX_LOG_ITEMS = 20;
const LOG_STORAGE_KEY = "dashboardColtivazioniLog";
const HISTORY_STORAGE_KEY = "dashboardColtivazioniHourlyHistory";
const HISTORY_RETENTION_DAYS = 14;

let campi = [];
let activeFieldId = "campo_1";
let sensorIndex = 0;
let updateTimer = null;
let logItems = [];

const sensorLabels = {
  temperatura: { label: "Temperatura aria", unit: "°C", icon: "assets/img/temp.png" },
  umidita_aria: { label: "Umidita aria", unit: "%", icon: "assets/img/umidita.png" },
  umidita_suolo: { label: "Umidita suolo", unit: "%", icon: "assets/img/umidita.png" },
  luce: { label: "Luce", unit: "lux", icon: "assets/img/luce.png" },
  ph_suolo: { label: "pH suolo", unit: "", icon: "assets/img/ph.png" }
};

const actuatorLabels = {
  irrigazione: "Irrigazione",
  ventilazione: "Ventilazione",
  ombreggiatura: "Ombreggiatura"
};

const actuatorIcons = {
  irrigazione: "assets/img/umidita.png",
  ventilazione: "assets/img/ventilazione.png",
  ombreggiatura: "assets/img/luce.png"
};

async function loadData() {
  try {
    if (window.CAMPI_DEMO_DATA) {
    campi = window.CAMPI_DEMO_DATA.campi || [];
    renderCampo();
    startAutomaticUpdates();
    return;
    }

    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error("Dati demo non disponibili");
    }

    const data = await response.json();
    campi = data.campi || [];

    renderCampo();
    startAutomaticUpdates();
  } catch (error) {
    document.getElementById("updateStatus").textContent = "Errore caricamento dati";
  }
}

function renderCampo() {
  const campo = getActiveCampo();

  if (!campo) {
    return;
  }

  document.getElementById("fieldName").textContent = campo.nome;
  document.getElementById("fieldCrop").textContent = campo.coltura;

  document.querySelectorAll(".field-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.fieldId === activeFieldId);
  });

  renderSensorCards(campo);
  renderActuatorControls(campo);
  checkAlerts();
}

function updateSensorValues() {
  const campo = getActiveCampo();

  if (!campo) {
    return;
  }

  const sensorLength = getSensorLength(campo);
  sensorIndex = (sensorIndex + 1) % sensorLength;

  renderSensorCards(campo);
  checkAlerts();
  saveHourlySensorHistory(campo);

  document.getElementById("updateStatus").textContent = `Ultimo aggiornamento: ${formatTime()}`;
}

function checkAlerts() {
  const campo = getActiveCampo();
  const alertList = document.getElementById("alertList");
  const alerts = [];

  Object.keys(campo.sensori).forEach((sensorKey) => {
    const value = getCurrentSensorValue(campo, sensorKey);
    const threshold = campo.soglie[sensorKey];
    const sensorName = sensorLabels[sensorKey].label;

    applyAutomaticActions(campo, sensorKey, value, threshold);

    if (value < threshold.min) {
      alerts.push(`${sensorName}: parametro troppo basso`);
    }

    if (value > threshold.max) {
      alerts.push(`${sensorName}: parametro troppo alto`);
    }
  });

  if (alerts.length === 0) {
    alertList.innerHTML = `
      <div class="alert-ok">
        <span class="alert-icon" aria-hidden="true"><img src="assets/img/umidita.png" alt=""></span>
        <span>Nessun alert attivo</span>
      </div>
    `;
    return;
  }

  alertList.innerHTML = alerts.map((message) => `
    <div class="alert-item">
      <span class="alert-icon" aria-hidden="true"><img src="assets/img/luce.png" alt=""></span>
      <span>${message}</span>
    </div>
  `).join("");
  alerts.forEach((message) => writeLog(`Alert: ${message}`));
}

function applyAutomaticActions(campo, sensorKey, value, threshold) {
  if (sensorKey !== "umidita_suolo") {
    return;
  }

  if (value <= threshold.min && !campo.attuatori.irrigazione) {
    campo.attuatori.irrigazione = true;
    renderActuatorControls(campo);
    writeLog(`Irrigazione attivata automaticamente su ${campo.nome}`);
  }

  if (value > threshold.min && campo.attuatori.irrigazione) {
    campo.attuatori.irrigazione = false;
    renderActuatorControls(campo);
    writeLog(`Irrigazione disattivata automaticamente su ${campo.nome}`);
  }
}

function switchCampo(fieldId) {
  if (fieldId === activeFieldId) {
    return;
  }

  activeFieldId = fieldId;
  sensorIndex = 0;
  renderCampo();
}

function toggleActuator(actuatorKey) {
  const campo = getActiveCampo();
  campo.attuatori[actuatorKey] = !campo.attuatori[actuatorKey];

  renderActuatorControls(campo);

  const action = campo.attuatori[actuatorKey] ? "attivata" : "disattivata";
  writeLog(`${actuatorLabels[actuatorKey]} ${action} manualmente su ${campo.nome}`);
}

function writeLog(message) {
  logItems.unshift(`${formatTime()} - ${message}`);
  logItems = logItems.slice(0, MAX_LOG_ITEMS);

  saveLog();
  renderLog();
  updateExportLogButton();
}

function formatTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function exportLog() {
  if (logItems.length === 0) {
    return;
  }

  const content = logItems.join("\n");
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = downloadUrl;
  link.download = `log-eventi-${getDateForFileName()}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(downloadUrl);
}

function updateExportLogButton() {
  const exportButton = document.getElementById("exportLogButton");
  const clearButton = document.getElementById("clearLogButton");
  const hasLogItems = logItems.length > 0;

  exportButton.disabled = !hasLogItems;
  clearButton.disabled = !hasLogItems;
}

function loadSavedLog() {
  const savedLog = localStorage.getItem(LOG_STORAGE_KEY);

  if (!savedLog) {
    return;
  }

  try {
    logItems = JSON.parse(savedLog).slice(0, MAX_LOG_ITEMS);
    renderLog();
    updateExportLogButton();
  } catch (error) {
    // Se il dato salvato non e valido, lo ignoriamo e ripartiamo con log vuoto.
    localStorage.removeItem(LOG_STORAGE_KEY);
    logItems = [];
  }
}

function saveLog() {
  localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(logItems));
}

function renderLog() {
  const eventLog = document.getElementById("eventLog");

  eventLog.innerHTML = "";

  logItems.forEach((message) => {
    const item = document.createElement("li");
    const separatorIndex = message.indexOf(" - ");

    if (separatorIndex > -1) {
      const time = message.slice(0, separatorIndex);
      const text = message.slice(separatorIndex + 3);

      item.innerHTML = `
        <span class="log-time">${time}</span>
        <span class="log-message">${text}</span>
      `;
    } else {
      item.textContent = message;
    }

    eventLog.appendChild(item);
  });
}

function clearLog() {
  logItems = [];
  localStorage.removeItem(LOG_STORAGE_KEY);
  renderLog();
  updateExportLogButton();
}

function saveHourlySensorHistory(campo) {
  const now = new Date();
  const date = formatDateForStorage(now);
  const hour = String(now.getHours()).padStart(2, "0");
  const history = loadHourlyHistory();
  const key = `${date}|${campo.id}|${hour}`;

  if (!history[key]) {
    history[key] = {
      date,
      hour,
      fieldId: campo.id,
      fieldName: campo.nome,
      coltura: campo.coltura,
      samples: 0,
      sensori: {}
    };
  }

  Object.keys(campo.sensori).forEach((sensorKey) => {
    const value = getCurrentSensorValue(campo, sensorKey);
    const sensorStats = history[key].sensori[sensorKey] || {
      sum: 0,
      min: value,
      max: value,
      last: value
    };

    sensorStats.sum += value;
    sensorStats.min = Math.min(sensorStats.min, value);
    sensorStats.max = Math.max(sensorStats.max, value);
    sensorStats.last = value;
    history[key].sensori[sensorKey] = sensorStats;
  });

  history[key].samples += 1;
  saveHourlyHistory(pruneHourlyHistory(history));
}

function loadHourlyHistory() {
  const savedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);

  if (!savedHistory) {
    return {};
  }

  try {
    return JSON.parse(savedHistory);
  } catch (error) {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
    return {};
  }
}

function saveHourlyHistory(history) {
  localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
}

function pruneHourlyHistory(history) {
  const today = new Date();
  const cutoff = new Date(today);
  cutoff.setDate(today.getDate() - HISTORY_RETENTION_DAYS);
  const cutoffDate = formatDateForStorage(cutoff);

  return Object.fromEntries(
    Object.entries(history).filter((entry) => entry[1].date >= cutoffDate)
  );
}

function formatDateForStorage(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getDateForFileName() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}_${hours}-${minutes}`;
}

function renderSensorCards(campo) {
  const sensorCards = document.getElementById("sensorCards");

  sensorCards.innerHTML = Object.keys(campo.sensori).map((sensorKey) => {
    const values = campo.sensori[sensorKey];
    const value = getCurrentSensorValue(campo, sensorKey);
    const threshold = campo.soglie[sensorKey];
    const metadata = sensorLabels[sensorKey];
    const statusClass = getSensorStatusClass(value, threshold);
    const unit = metadata.unit ? ` ${metadata.unit}` : "";
    const sparkline = generateSparkline(values, statusClass, sensorIndex);
    const statusLabel = statusClass === "alarm" ? "Attenzione" : "Normale";

    return `
      <article class="sensor-card ${statusClass}">
        <p class="sensor-label">
          <span class="sensor-icon" aria-hidden="true"><img src="${metadata.icon}" alt=""></span>
          <span>${metadata.label}</span>
        </p>
        <p class="sensor-value">${value}${unit}</p>
        ${sparkline}
        <p class="sensor-range">Soglia: ${threshold.min} - ${threshold.max}${unit}</p>
        <p class="sensor-status">${statusLabel}</p>
      </article>
    `;
  }).join("");
}

function generateSparkline(values, status, currentIndex = 0) {
  const width = 180;
  const height = 48;
  const padding = 4;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  // Normalizziamo i 10 valori nel box SVG, mantenendo il grafico leggibile anche con valori uguali.
  const points = values.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / (values.length - 1);
    const normalized = (value - min) / range;
    const y = height - padding - normalized * (height - padding * 2);

    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const linePoints = points.join(" ");
  const areaPoints = `${padding},${height - padding} ${linePoints} ${width - padding},${height - padding}`;
  const currentPoint = points[currentIndex % points.length].split(",");
  const statusClass = status === "alarm" ? "warning" : "normal";

  return `
    <svg class="sparkline sparkline-${statusClass}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Andamento ultimi 10 valori" preserveAspectRatio="none">
      <polyline class="sparkline-area" points="${areaPoints}"></polyline>
      <polyline class="sparkline-path" points="${linePoints}"></polyline>
      <circle class="sparkline-point" cx="${currentPoint[0]}" cy="${currentPoint[1]}" r="3.2"></circle>
    </svg>
  `;
}

function renderActuatorControls(campo) {
  const actuatorControls = document.getElementById("actuatorControls");

  actuatorControls.innerHTML = Object.keys(campo.attuatori).map((actuatorKey) => {
    const isOn = campo.attuatori[actuatorKey];
    const status = isOn ? "ON" : "OFF";
    const className = isOn ? "actuator-button on" : "actuator-button";

    return `
      <button class="${className}" type="button" data-actuator="${actuatorKey}">
        <span class="actuator-name">
          <span class="actuator-icon" aria-hidden="true"><img src="${actuatorIcons[actuatorKey]}" alt=""></span>
          <span>${actuatorLabels[actuatorKey]}</span>
        </span>
        <span class="actuator-state">${status}</span>
      </button>
    `;
  }).join("");

  actuatorControls.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => toggleActuator(button.dataset.actuator));
  });
}

function getActiveCampo() {
  return campi.find((campo) => campo.id === activeFieldId);
}

function getCurrentSensorValue(campo, sensorKey) {
  return campo.sensori[sensorKey][sensorIndex];
}

function getSensorLength(campo) {
  const firstSensorKey = Object.keys(campo.sensori)[0];
  return campo.sensori[firstSensorKey].length;
}

function getSensorStatusClass(value, threshold) {
  if (value < threshold.min || value > threshold.max) {
    return "alarm";
  }

  return "";
}

function startAutomaticUpdates() {
  clearInterval(updateTimer);
  updateTimer = setInterval(updateSensorValues, UPDATE_INTERVAL_MS);
  document.getElementById("updateStatus").textContent = `Ultimo aggiornamento: ${formatTime()}`;

  const campo = getActiveCampo();

  if (campo) {
    saveHourlySensorHistory(campo);
  }
}

document.querySelectorAll(".field-button").forEach((button) => {
  button.addEventListener("click", () => switchCampo(button.dataset.fieldId));
});

document.getElementById("exportLogButton").addEventListener("click", exportLog);
document.getElementById("clearLogButton").addEventListener("click", clearLog);

loadSavedLog();
loadData();
