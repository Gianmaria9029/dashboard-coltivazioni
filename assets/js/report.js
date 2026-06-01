const HISTORY_STORAGE_KEY = "dashboardColtivazioniHourlyHistory";

let reportRows = [];

function initReportPage() {
  populateFieldSelect();
  setDefaultDate();
  renderReport();

  document.getElementById("reportDate").addEventListener("change", renderReport);
  document.getElementById("reportField").addEventListener("change", renderReport);
  document.getElementById("exportHumidityButton").addEventListener("click", exportHumidityCsv);
}

function populateFieldSelect() {
  const reportField = document.getElementById("reportField");
  const campi = window.CAMPI_DEMO_DATA?.campi || [];

  reportField.innerHTML = campi.map((campo) => (
    `<option value="${campo.id}">${campo.nome}</option>`
  )).join("");
}

function setDefaultDate() {
  document.getElementById("reportDate").value = formatDateForStorage(new Date());
}

function renderReport() {
  const selectedDate = document.getElementById("reportDate").value;
  const selectedFieldId = document.getElementById("reportField").value;
  const history = Object.values(loadHourlyHistory());

  reportRows = history
    .filter((record) => record.date === selectedDate && record.fieldId === selectedFieldId)
    .sort((a, b) => a.hour.localeCompare(b.hour))
    .map(formatReportRow);

  renderSummary(reportRows);
  renderTable(reportRows);
  updateReportStatus(reportRows.length);
}

function formatReportRow(record) {
  const air = record.sensori.umidita_aria;
  const soil = record.sensori.umidita_suolo;

  return {
    date: record.date,
    hour: `${record.hour}:00`,
    fieldName: record.fieldName,
    airAverage: getAverage(air, record.samples),
    soilAverage: getAverage(soil, record.samples),
    samples: record.samples
  };
}

function renderSummary(rows) {
  const totalSamples = rows.reduce((total, row) => total + row.samples, 0);
  const airAverage = getWeightedAverage(rows, "airAverage");
  const soilAverage = getWeightedAverage(rows, "soilAverage");

  document.getElementById("availableHours").textContent = rows.length;
  document.getElementById("totalSamples").textContent = totalSamples;
  document.getElementById("avgAirHumidity").textContent = formatPercent(airAverage);
  document.getElementById("avgSoilHumidity").textContent = formatPercent(soilAverage);
}

function renderTable(rows) {
  const tableBody = document.getElementById("humidityReportRows");

  if (rows.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5">Nessun dato disponibile per i filtri selezionati.</td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = rows.map((row) => `
    <tr>
      <td>${row.hour}</td>
      <td>${row.fieldName}</td>
      <td>${formatPercent(row.airAverage)}</td>
      <td>${formatPercent(row.soilAverage)}</td>
      <td>${row.samples}</td>
    </tr>
  `).join("");
}

function updateReportStatus(rowCount) {
  const reportStatus = document.getElementById("reportStatus");
  const exportButton = document.getElementById("exportHumidityButton");

  reportStatus.textContent = rowCount > 0
    ? `${rowCount} ore disponibili`
    : "Nessun dato per il filtro";
  exportButton.disabled = rowCount === 0;
}

function exportHumidityCsv() {
  if (reportRows.length === 0) {
    return;
  }

  const selectedDate = document.getElementById("reportDate").value;
  const selectedFieldId = document.getElementById("reportField").value;
  const header = "data,ora,campo,umidita_aria_media,umidita_suolo_media,campioni";
  const lines = reportRows.map((row) => [
    row.date,
    row.hour,
    row.fieldName,
    row.airAverage.toFixed(1),
    row.soilAverage.toFixed(1),
    row.samples
  ].join(","));

  downloadTextFile(
    `umidita-oraria-${selectedDate}-${selectedFieldId}.csv`,
    [header, ...lines].join("\n")
  );
}

function loadHourlyHistory() {
  const savedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);

  if (!savedHistory) {
    return {};
  }

  try {
    return JSON.parse(savedHistory);
  } catch (error) {
    return {};
  }
}

function getAverage(sensorStats, samples) {
  if (!sensorStats || samples === 0) {
    return null;
  }

  return sensorStats.sum / samples;
}

function getWeightedAverage(rows, key) {
  const usableRows = rows.filter((row) => row[key] !== null);
  const totalSamples = usableRows.reduce((total, row) => total + row.samples, 0);

  if (totalSamples === 0) {
    return null;
  }

  return usableRows.reduce((total, row) => (
    total + row[key] * row.samples
  ), 0) / totalSamples;
}

function formatPercent(value) {
  if (value === null) {
    return "-";
  }

  return `${value.toFixed(1)}%`;
}

function formatDateForStorage(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function downloadTextFile(fileName, content) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = downloadUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(downloadUrl);
}

initReportPage();
