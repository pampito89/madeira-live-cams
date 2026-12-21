const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const ts = require('typescript');

function loadModule() {
  const filename = require.resolve('../lib/airportLandingHistory.ts');
  const source = fs.readFileSync(filename, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const mod = { exports: {} };
  new Function('module', 'exports', 'require', outputText)(mod, mod.exports, name => {
    if (name === '@upstash/redis') return { Redis: { fromEnv: () => null } };
    return require(name);
  });
  return mod.exports;
}

const { extractPhysicalArrivals, mergeLandingDayRecord, toPublicLandingHistory } = loadModule();

test('extractPhysicalArrivals deduplicates codeshares and classifies landed, delayed, diverted, canceled', () => {
  const now = Date.parse('2026-12-21T20:00:00Z');
  const rows = [
    // Operating flight TP1685 + its Lufthansa codeshare LH6912 -> should count as ONE physical landed flight
    {
      flight_status: 'landed',
      airline: { name: 'TAP Air Portugal' },
      flight: { iata: 'TP1685', codeshared: null },
      departure: { iata: 'LIS', airport: 'Lisbon' },
      arrival: { iata: 'FNC', scheduled: '2026-12-21T10:00:00+00:00', actual: '2026-12-21T10:05:00+00:00', delay: 5 },
    },
    {
      flight_status: 'landed',
      airline: { name: 'Lufthansa' },
      flight: { iata: 'LH6912', codeshared: { airline_name: 'TAP Air Portugal', flight_iata: 'TP1685' } },
      departure: { iata: 'LIS', airport: 'Lisbon' },
      arrival: { iata: 'FNC', scheduled: '2026-12-21T10:00:00+00:00', actual: '2026-12-21T10:05:00+00:00', delay: 5 },
    },
    // Delayed flight (+35 min, landed)
    {
      flight_status: 'landed',
      airline: { name: 'easyJet' },
      flight: { iata: 'U28521', codeshared: null },
      departure: { iata: 'LGW', airport: 'London Gatwick' },
      arrival: { iata: 'FNC', scheduled: '2026-12-21T12:00:00+00:00', actual: '2026-12-21T12:35:00+00:00', delay: 35 },
    },
    // Diverted flight
    {
      flight_status: 'diverted',
      airline: { name: 'Ryanair' },
      flight: { iata: 'FR1234', codeshared: null },
      departure: { iata: 'OPO', airport: 'Porto' },
      arrival: { iata: 'FNC', scheduled: '2026-12-21T15:00:00+00:00' },
    },
    // Canceled flight
    {
      flight_status: 'cancelled',
      airline: { name: 'Transavia' },
      flight: { iata: 'HV5678', codeshared: null },
      departure: { iata: 'AMS', airport: 'Amsterdam' },
      arrival: { iata: 'FNC', scheduled: '2026-12-21T17:00:00+00:00' },
    },
  ];

  const flights = extractPhysicalArrivals(rows, '2026-12-21', now);
  assert.equal(flights.length, 4);
  assert.equal(flights[0].number, 'TP1685');
  assert.equal(flights[0].outcome, 'landed');
  assert.equal(flights[1].outcome, 'delayed');
  assert.equal(flights[2].outcome, 'diverted');
  assert.equal(flights[3].outcome, 'canceled');
});

test('mergeLandingDayRecord preserves peak forecast risk across multiple runs and strips internal map for public API', () => {
  const afternoon = mergeLandingDayRecord(undefined, {
    date: '2026-12-21',
    updatedAt: '2026-12-21T15:00:00Z',
    flights: [
      { key: 'LIS:2026-12-21T10:00', number: 'TP1685', airline: 'TAP', origin: 'Lisbon', originCode: 'LIS', scheduled: '2026-12-21T10:00:00Z', actual: '2026-12-21T10:02:00Z', delayMin: 2, outcome: 'landed' },
      { key: 'OPO:2026-12-21T18:00', number: 'FR100', airline: 'Ryanair', origin: 'Porto', originCode: 'OPO', scheduled: '2026-12-21T18:00:00Z', actual: null, delayMin: null, outcome: 'pending' },
    ],
    forecast: { level: 'danger', peakLimitRatio: 1.09, peakGustKmh: 50, peakWindDirMagDeg: 345, peakHour: '16:00', peakSector: 'north' },
    metar: { observedAt: '2026-12-21T14:30:00Z', windKmh: 30, gustKmh: 48, direction: 350 },
  });

  const night = mergeLandingDayRecord(afternoon, {
    date: '2026-12-21',
    updatedAt: '2026-12-21T23:45:00Z',
    flights: [
      { key: 'OPO:2026-12-21T18:00', number: 'FR100', airline: 'Ryanair', origin: 'Porto', originCode: 'OPO', scheduled: '2026-12-21T18:00:00Z', actual: null, delayMin: null, outcome: 'diverted' },
    ],
    forecast: { level: 'ok', peakLimitRatio: 0.45, peakGustKmh: 22, peakWindDirMagDeg: 70, peakHour: '23:00', peakSector: 'ocean' },
    metar: { observedAt: '2026-12-21T23:30:00Z', windKmh: 15, gustKmh: null, direction: 60 },
  });

  assert.equal(night.summary.total, 2);
  assert.equal(night.summary.landed, 1);
  assert.equal(night.summary.diverted, 1);
  assert.equal(night.summary.pending, 0);
  // Preserved higher forecast risk and higher METAR peak from afternoon run
  assert.equal(night.forecast.level, 'danger');
  assert.equal(night.metarPeak.gustKmh, 48);
  assert.equal(night.disrupted.length, 1);
  assert.equal(night.disrupted[0].number, 'FR100');

  const pub = toPublicLandingHistory({ updatedAt: night.updatedAt, days: [night] });
  assert.equal(pub.days[0].flights, undefined);
});
