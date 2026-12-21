/**
 * Official landing wind limitation model for Madeira Airport (LPMA / FNC).
 *
 * Based on AIP Portugal LPMA AD 2.20 (NAV Portugal, mandatory landing limits,
 * magnetic wind directions, Runway 05/23):
 *  - 300°–010° MAG: 15 kt mean (28 km/h) / 25 kt gust (46 km/h) — mountain rotor / severe turbulence
 *  - 020°–040° MAG: 20 kt mean (37 km/h) / 30 kt gust (56 km/h) — moderate turbulence
 *  - 120°–190° MAG: RWY 05 (headwind ~120°–140°): 20 kt / 30 kt (37 / 56 km/h)
 *                   RWY 23 (headwind ~141°–190°): 15 kt / 25 kt (28 / 46 km/h)
 *  - 200°–230° MAG: 25 kt incl. gusts (46 km/h) on MID/Rosário anemometers
 *  - Unlisted sectors (050°–110° MAG open ocean / RWY 05 aligned; 240°–290° MAG W):
 *    no mandatory AIP sector cap; general operational wind thresholds apply.
 *
 * Open-Meteo provides true (geographic) wind direction; Madeira magnetic
 * declination is ~5° W, so MAG ≈ (TRUE + 5) mod 360.
 */

export type AirportRiskLevel = 'ok' | 'mod' | 'hard' | 'danger';

export type AirportWindSector =
  | 'north'
  | 'northeast'
  | 'ocean'
  | 'southeast'
  | 'south'
  | 'southwest'
  | 'west'
  | 'unknown';

export type LpmaSectorLimit = {
  sector: AirportWindSector;
  runway: '05' | '23' | '05/23';
  mandatoryAip: boolean;
  limitMeanKt: number;
  limitGustKt: number;
  limitMeanKmh: number;
  limitGustKmh: number;
};

export type LpmaWindAssessment = LpmaSectorLimit & {
  trueDeg: number | null;
  magDeg: number | null;
  effectiveGustKmh: number;
  limitRatio: number;
  level: AirportRiskLevel;
};

export const MADEIRA_MAGNETIC_DECLINATION_W = 5;
const KT_TO_KMH = 1.852;

const kmh = (kt: number) => Math.round(kt * KT_TO_KMH);

const SECTOR_LIMITS: Record<AirportWindSector, LpmaSectorLimit> = {
  north: {
    sector: 'north',
    runway: '05/23',
    mandatoryAip: true,
    limitMeanKt: 15,
    limitGustKt: 25,
    limitMeanKmh: kmh(15), // 28
    limitGustKmh: kmh(25), // 46
  },
  northeast: {
    sector: 'northeast',
    runway: '05',
    mandatoryAip: true,
    limitMeanKt: 20,
    limitGustKt: 30,
    limitMeanKmh: kmh(20), // 37
    limitGustKmh: kmh(30), // 56
  },
  ocean: {
    sector: 'ocean',
    runway: '05',
    mandatoryAip: false,
    limitMeanKt: 25,
    limitGustKt: 35,
    limitMeanKmh: kmh(25), // 46
    limitGustKmh: kmh(35), // 65
  },
  southeast: {
    sector: 'southeast',
    runway: '05',
    mandatoryAip: true,
    limitMeanKt: 20,
    limitGustKt: 30,
    limitMeanKmh: kmh(20), // 37
    limitGustKmh: kmh(30), // 56
  },
  south: {
    sector: 'south',
    runway: '23',
    mandatoryAip: true,
    limitMeanKt: 15,
    limitGustKt: 25,
    limitMeanKmh: kmh(15), // 28
    limitGustKmh: kmh(25), // 46
  },
  southwest: {
    sector: 'southwest',
    runway: '23',
    mandatoryAip: true,
    limitMeanKt: 25,
    limitGustKt: 25,
    limitMeanKmh: kmh(25), // 46
    limitGustKmh: kmh(25), // 46
  },
  west: {
    sector: 'west',
    runway: '23',
    mandatoryAip: false,
    limitMeanKt: 25,
    limitGustKt: 32,
    limitMeanKmh: kmh(25), // 46
    limitGustKmh: kmh(32), // 59
  },
  unknown: {
    sector: 'unknown',
    runway: '05/23',
    mandatoryAip: false,
    limitMeanKt: 22,
    limitGustKt: 32,
    limitMeanKmh: 40,
    limitGustKmh: 60,
  },
};

export function normalizeDegrees(deg: number): number {
  return ((Math.round(deg) % 360) + 360) % 360;
}

export function trueToMagneticDegrees(trueDeg: number): number {
  return normalizeDegrees(trueDeg + MADEIRA_MAGNETIC_DECLINATION_W);
}

/**
 * Maps magnetic wind direction (0–359°) to the corresponding LPMA AD 2.20 sector.
 * AIP publishes 10°-rounded sector boundaries; we split the 10° gaps at midpoints
 * (e.g. 295°–014° for 300°–010°) so every forecast angle maps deterministically.
 */
export function getLpmaSectorForMagDeg(magDeg: number): LpmaSectorLimit {
  const d = normalizeDegrees(magDeg);
  if (d >= 295 || d <= 14) return SECTOR_LIMITS.north;
  if (d <= 44) return SECTOR_LIMITS.northeast;
  if (d <= 114) return SECTOR_LIMITS.ocean;
  if (d <= 140) return SECTOR_LIMITS.southeast;
  if (d <= 194) return SECTOR_LIMITS.south;
  if (d <= 234) return SECTOR_LIMITS.southwest;
  return SECTOR_LIMITS.west;
}

export function getLpmaSectorForTrueDeg(trueDeg: number | null | undefined): LpmaSectorLimit {
  if (typeof trueDeg !== 'number' || !Number.isFinite(trueDeg)) {
    return SECTOR_LIMITS.unknown;
  }
  return getLpmaSectorForMagDeg(trueToMagneticDegrees(trueDeg));
}

export const RISK_RANK: Record<AirportRiskLevel, number> = {
  ok: 0,
  mod: 1,
  hard: 2,
  danger: 3,
};

export function maxRiskLevel(a: AirportRiskLevel, b: AirportRiskLevel): AirportRiskLevel {
  return RISK_RANK[a] >= RISK_RANK[b] ? a : b;
}

/**
 * Open-Meteo's NWP grid over Madeira's steep coastal cliffs systematically inflates
 * parameterized `wind_gusts_10m` to ~2.8–3.2× sustained wind even on calm 15 km/h days
 * (verified against live LPMA METAR). Real coastal runway gusts scale ~1.4–1.55×
 * sustained wind outside convective thunderstorms.
 */
export function calibrateRunwayGust(
  rawGustKmh: number,
  windKmh: number | null | undefined,
  weatherCode = 1,
): number {
  const gust = Number.isFinite(rawGustKmh) && rawGustKmh >= 0 ? Math.round(rawGustKmh) : 0;
  if (weatherCode >= 95) return gust;
  if (typeof windKmh !== 'number' || !Number.isFinite(windKmh) || windKmh < 0) return gust;
  const physicalCap = Math.round(windKmh * 1.5 + 6);
  return Math.max(Math.round(windKmh), Math.min(gust, physicalCap));
}

/**
 * Evaluates landing risk on LPMA Runway 05/23 using sustained wind, calibrated gusts,
 * and wind direction against AIP Portugal LPMA AD 2.20 sector limits.
 *
 * When wind direction is unavailable, falls back to conservative gust-only
 * thresholds (30 / 45 / 60 km/h).
 */
export function assessLpmaWind(params: {
  windKmh?: number | null;
  gustKmh: number;
  windDirTrueDeg?: number | null;
  weatherCode?: number;
  hasSevereWarning?: boolean;
}): LpmaWindAssessment {
  const { windKmh, gustKmh, windDirTrueDeg, weatherCode = 1, hasSevereWarning = false } = params;
  const isStormCode = weatherCode >= 95;
  const hasDir = typeof windDirTrueDeg === 'number' && Number.isFinite(windDirTrueDeg);
  const trueDeg = hasDir ? normalizeDegrees(windDirTrueDeg) : null;
  const magDeg = trueDeg !== null ? trueToMagneticDegrees(trueDeg) : null;
  const limit = magDeg !== null ? getLpmaSectorForMagDeg(magDeg) : SECTOR_LIMITS.unknown;

  const meanVal = typeof windKmh === 'number' && Number.isFinite(windKmh) && windKmh >= 0 ? windKmh : null;
  const effectiveGustKmh = calibrateRunwayGust(gustKmh, meanVal, weatherCode);

  const gustRatio = effectiveGustKmh / limit.limitGustKmh;
  const meanRatio = meanVal !== null ? meanVal / limit.limitMeanKmh : 0;
  const limitRatio = Math.round(Math.max(gustRatio, meanRatio) * 100) / 100;

  let level: AirportRiskLevel;
  if (hasSevereWarning || isStormCode) {
    level = 'danger';
  } else if (!hasDir) {
    // Directionless fallback preserves legacy conservative thresholds
    if (effectiveGustKmh >= 60) level = 'danger';
    else if (effectiveGustKmh >= 45) level = 'hard';
    else if (effectiveGustKmh >= 30) level = 'mod';
    else level = 'ok';
  } else if (limitRatio >= 1.0) {
    level = 'danger';
  } else if (limitRatio >= 0.85) {
    level = 'hard';
  } else if (limitRatio >= 0.7) {
    level = 'mod';
  } else {
    level = 'ok';
  }

  return {
    ...limit,
    trueDeg,
    magDeg,
    effectiveGustKmh,
    limitRatio,
    level,
  };
}

const COMPASS_16 = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'] as const;

export function formatCompass(deg: number | null | undefined): string {
  if (typeof deg !== 'number' || !Number.isFinite(deg)) return '';
  const idx = Math.round(normalizeDegrees(deg) / 22.5) % 16;
  return COMPASS_16[idx];
}
