/**
 * Sync curated CSVs (stations/trains) into JSON payloads
 * the front-end can fetch at runtime.
 *
 * Usage:
 *   node scripts/syncData.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const OUTPUT_DIR = path.join(DATA_DIR, 'generated');

const parseCsv = (raw, mapper) => {
  const [headerLine, ...lines] = raw
    .trim()
    .split(/\r?\n/)
    .filter(Boolean);
  const headers = headerLine.split(',').map((col) => col.trim());
  return lines.map((line) => {
    const cells = line.split(',').map((cell) => cell.trim());
    const row = headers.reduce((acc, header, index) => {
      acc[header] = cells[index] || '';
      return acc;
    }, {});
    return mapper ? mapper(row) : row;
  });
};

const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const readFile = (target) => fs.readFileSync(target, 'utf-8');
const writeJson = (target, data) =>
  fs.writeFileSync(target, JSON.stringify(data, null, 2));

const syncStations = () => {
  const csvPath = path.join(DATA_DIR, 'stations.csv');
  const outPath = path.join(OUTPUT_DIR, 'stations.json');
  const rows = parseCsv(readFile(csvPath), (row) => ({
    code: row.code,
    city: row.city,
    name: row.name,
    state: row.state,
    zone: row.zone,
  }));
  writeJson(outPath, rows);
  return rows.length;
};

const syncTrains = () => {
  const csvPath = path.join(DATA_DIR, 'trains.csv');
  const outPath = path.join(OUTPUT_DIR, 'trains.json');
  const rows = parseCsv(readFile(csvPath), (row) => ({
    number: row.number,
    name: row.name,
    origin: row.origin,
    destination: row.destination,
    departure: row.departure,
    arrival: row.arrival,
    duration: row.duration,
    days: row.days,
    classes: row.classes ? row.classes.split('|').map((c) => c.trim()) : [],
    status: row.status,
  }));
  writeJson(outPath, rows);
  return rows.length;
};

const main = () => {
  ensureDir(OUTPUT_DIR);
  const stationCount = syncStations();
  const trainCount = syncTrains();
  console.log(
    `Synced ${stationCount} stations and ${trainCount} trains into ${OUTPUT_DIR}`
  );
};

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error('Sync failed:', error);
    process.exitCode = 1;
  }
}

