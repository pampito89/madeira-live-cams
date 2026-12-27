import { MADEIRA_TIME_ZONE, madeiraDate } from './sunriseTime';

export type VisibilityVerdict = 'good' | 'fog_risk' | 'insufficient_data';
export type CloudLayerStatus = 'clouds_below' | 'in_cloud' | null;
export type NearbyCameraKind = 'video' | 'snapshot';

export type ViewpointNearbyCamera = {
  id: string;
  href: string;
  kind: NearbyCameraKind;
  distanceKm: number;
};

export type ViewpointVisibilityConfig = {
  slug: string;
  shortName: string;
  latitude: number;
  longitude: number;
  elevationMeters: number;
  nearbyCameras: ViewpointNearbyCamera[];
  alternativeGuideHref: string;
};

export type VisibilityHour = {
  time: string;
  visibilityMeters: number | null;
  lowCloudPct: number | null;
  midCloudPct: number | null;
  highCloudPct: number | null;
  precipitationMm: number | null;
  precipitationProbPct: number | null;
  windSpeedKmh: number | null;
  cloud850Pct: number | null;
  cloud800Pct: number | null;
  humidity850Pct: number | null;
  humidity800Pct: number | null;
};

export type VisibilityWindow = {
  verdict: VisibilityVerdict;
  cloudLayer: CloudLayerStatus;
  hours: VisibilityHour[];
};

export type SunriseVisibilityWindow = VisibilityWindow & {
  sunriseTime: string | null;
  madeiraDate: string | null;
  isTomorrow: boolean;
};

export type ViewpointVisibilityForecast = {
  slug: string;
  source: 'Open-Meteo';
  fetchedAt: string;
  evaluatedAt: string;
  stale: boolean;
  elevationMeters: number;
  modelElevationMeters: number | null;
  nextHours: VisibilityWindow;
  nextSunrise: SunriseVisibilityWindow;
};

export type OpenMeteoVisibilityResponse = {
  elevation?: number;
  daily?: {
    time?: string[];
    sunrise?: string[];
  };
  hourly?: {
    time?: string[];
    visibility?: (number | null)[];
    cloud_cover_low?: (number | null)[];
    cloud_cover_mid?: (number | null)[];
    cloud_cover_high?: (number | null)[];
    precipitation?: (number | null)[];
    precipitation_probability?: (number | null)[];
    wind_speed_10m?: (number | null)[];
    cloud_cover_850hPa?: (number | null)[];
    cloud_cover_800hPa?: (number | null)[];
    relative_humidity_850hPa?: (number | null)[];
    relative_humidity_800hPa?: (number | null)[];
  };
};

export const MAX_FORECAST_AGE_MS = 90 * 60 * 1000;
export const OPEN_METEO_HOURLY_FIELDS = [
  'visibility',
  'cloud_cover_low',
  'cloud_cover_mid',
  'cloud_cover_high',
  'precipitation',
  'precipitation_probability',
  'wind_speed_10m',
  'cloud_cover_850hPa',
  'cloud_cover_800hPa',
  'relative_humidity_850hPa',
  'relative_humidity_800hPa',
] as const;

// Reusable configuration registry for viewpoints with model visibility & sunrise forecasts.
// Coordinates verified against OSM/IGP peaks:
// - Bica da Cana (32.7561, -17.0553, ~1580 m)
// - Pico Ruivo summit (32.7586, -16.9422, 1862 m)
export const VIEWPOINT_VISIBILITY_CONFIGS: Record<string, ViewpointVisibilityConfig> = {
  'bica-da-cana': {
    slug: 'bica-da-cana',
    shortName: 'Bica da Cana',
    latitude: 32.7561,
    longitude: -17.0553,
    elevationMeters: 1580,
    nearbyCameras: [
      { id: 'rabacal', href: '/cameras/rabacal', kind: 'video', distanceKm: 7.7 },
      { id: 'boaventura', href: '/cameras/boaventura', kind: 'snapshot', distanceKm: 8.7 },
    ],
    alternativeGuideHref: '/explore/pico-do-arieiro',
  },
  'pico-ruivo': {
    slug: 'pico-ruivo',
    shortName: 'Pico Ruivo',
    latitude: 32.7586,
    longitude: -16.9422,
    elevationMeters: 1862,
    nearbyCameras: [
      { id: 'achada-do-teixeira', href: '/cameras/achada-do-teixeira', kind: 'snapshot', distanceKm: 2.0 },
      { id: 'pico-do-arieiro', href: '/cameras/pico-do-arieiro', kind: 'snapshot', distanceKm: 2.9 },
    ],
    alternativeGuideHref: '/explore/pico-do-arieiro',
  },
  'fanal-forest': {
    slug: 'fanal-forest',
    shortName: 'Fanal Forest',
    latitude: 32.8108,
    longitude: -17.1427,
    elevationMeters: 1150,
    nearbyCameras: [
      { id: 'rabacal', href: '/cameras/rabacal', kind: 'video', distanceKm: 5.1 },
      { id: 'seixal-beach', href: '/cameras/seixal-beach', kind: 'video', distanceKm: 3.3 },
    ],
    alternativeGuideHref: '/explore/bica-da-cana',
  },
  'cabo-girao-skywalk': {
    slug: 'cabo-girao-skywalk',
    shortName: 'Cabo Girão',
    latitude: 32.6565,
    longitude: -17.0035,
    elevationMeters: 580,
    nearbyCameras: [
      { id: 'camara-de-lobos', href: '/cameras/camara-de-lobos', kind: 'snapshot', distanceKm: 1.1 },
      { id: 'ribeira-brava', href: '/cameras/ribeira-brava', kind: 'video', distanceKm: 5.9 },
    ],
    alternativeGuideHref: '/explore/eira-do-serrado',
  },
  'ponta-de-sao-lourenco': {
    slug: 'ponta-de-sao-lourenco',
    shortName: 'Ponta de São Lourenço',
    latitude: 32.7434,
    longitude: -16.7012,
    elevationMeters: 110,
    nearbyCameras: [
      { id: 'canical', href: '/cameras/canical', kind: 'snapshot', distanceKm: 3.4 },
      { id: 'machico-beach', href: '/cameras/machico-beach', kind: 'video', distanceKm: 6.4 },
    ],
    alternativeGuideHref: '/explore/ponta-do-rosto',
  },
  'pr6-25-fontes': {
    slug: 'pr6-25-fontes',
    shortName: 'PR6 25 Fontes',
    latitude: 32.7608,
    longitude: -17.1156,
    elevationMeters: 980,
    nearbyCameras: [
      { id: 'rabacal', href: '/cameras/rabacal', kind: 'video', distanceKm: 2.1 },
      { id: 'calheta-beach', href: '/cameras/calheta-beach', kind: 'video', distanceKm: 7.2 },
    ],
    alternativeGuideHref: '/explore/fanal-forest',
  },
  'pr9-levada-do-caldeirao-verde': {
    slug: 'pr9-levada-do-caldeirao-verde',
    shortName: 'PR9 Caldeirão Verde',
    latitude: 32.7804,
    longitude: -16.9056,
    elevationMeters: 900,
    nearbyCameras: [
      { id: 'achada-do-teixeira', href: '/cameras/achada-do-teixeira', kind: 'snapshot', distanceKm: 2.4 },
      { id: 'santana', href: '/cameras/santana', kind: 'snapshot', distanceKm: 4.9 },
    ],
    alternativeGuideHref: '/explore/pico-ruivo',
  },
  'anjos-waterfall': {
    slug: 'anjos-waterfall',
    shortName: 'Cascata dos Anjos',
    latitude: 32.6876,
    longitude: -17.1156,
    elevationMeters: 30,
    nearbyCameras: [
      { id: 'ponta-do-sol', href: '/cameras/ponta-do-sol', kind: 'video', distanceKm: 1.5 },
      { id: 'ribeira-brava', href: '/cameras/ribeira-brava', kind: 'video', distanceKm: 5.2 },
    ],
    alternativeGuideHref: '/explore/calheta-beach',
  },
  'achadas-da-cruz-cable-car': {
    slug: 'achadas-da-cruz-cable-car',
    shortName: 'Achadas da Cruz',
    latitude: 32.853,
    longitude: -17.21,
    elevationMeters: 450,
    nearbyCameras: [
      { id: 'porto-moniz', href: '/cameras/porto-moniz', kind: 'video', distanceKm: 4.4 },
      { id: 'porto-moniz-panorama', href: '/cameras/porto-moniz-panorama', kind: 'video', distanceKm: 4.4 },
    ],
    alternativeGuideHref: '/explore/porto-moniz-natural-pools',
  },
  'porto-moniz-natural-pools': {
    slug: 'porto-moniz-natural-pools',
    shortName: 'Porto Moniz Pools',
    latitude: 32.8662,
    longitude: -17.1664,
    elevationMeters: 5,
    nearbyCameras: [
      { id: 'porto-moniz', href: '/cameras/porto-moniz', kind: 'video', distanceKm: 0.1 },
      { id: 'porto-moniz-panorama', href: '/cameras/porto-moniz-panorama', kind: 'video', distanceKm: 0.2 },
    ],
    alternativeGuideHref: '/explore/praia-do-porto-do-seixal',
  },
  'praia-do-porto-do-seixal': {
    slug: 'praia-do-porto-do-seixal',
    shortName: 'Seixal Beach',
    latitude: 32.8219,
    longitude: -17.1098,
    elevationMeters: 5,
    nearbyCameras: [
      { id: 'seixal-beach', href: '/cameras/seixal-beach', kind: 'video', distanceKm: 0.3 },
      { id: 'seixal', href: '/cameras/seixal', kind: 'video', distanceKm: 0.7 },
    ],
    alternativeGuideHref: '/explore/porto-moniz-natural-pools',
  },
  'ponta-do-rosto': {
    slug: 'ponta-do-rosto',
    shortName: 'Ponta do Rosto',
    latitude: 32.7446,
    longitude: -16.7067,
    elevationMeters: 110,
    nearbyCameras: [
      { id: 'canical', href: '/cameras/canical', kind: 'snapshot', distanceKm: 2.9 },
      { id: 'machico-beach', href: '/cameras/machico-beach', kind: 'video', distanceKm: 5.9 },
    ],
    alternativeGuideHref: '/explore/ponta-de-sao-lourenco',
  },
  'miradouro-do-guindaste': {
    slug: 'miradouro-do-guindaste',
    shortName: 'Miradouro do Guindaste',
    latitude: 32.7927,
    longitude: -16.8523,
    elevationMeters: 45,
    nearbyCameras: [
      { id: 'praia-do-faial', href: '/cameras/praia-do-faial', kind: 'snapshot', distanceKm: 0.2 },
      { id: 'santana', href: '/cameras/santana', kind: 'snapshot', distanceKm: 1.5 },
    ],
    alternativeGuideHref: '/explore/ponta-do-rosto',
  },
};

export function getViewpointVisibilityConfig(slug: string): ViewpointVisibilityConfig | null {
  return Object.prototype.hasOwnProperty.call(VIEWPOINT_VISIBILITY_CONFIGS, slug) ? VIEWPOINT_VISIBILITY_CONFIGS[slug] : null;
}

export function buildOpenMeteoVisibilityUrl(config: ViewpointVisibilityConfig): string {
  const params = new URLSearchParams({
    latitude: String(config.latitude),
    longitude: String(config.longitude),
    hourly: OPEN_METEO_HOURLY_FIELDS.join(','),
    daily: 'sunrise',
    forecast_days: '3',
    timezone: 'GMT',
    wind_speed_unit: 'kmh',
  });
  return `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
}

function readFiniteNumber(values: (number | null)[] | undefined, index: number): number | null {
  const value = values?.[index];
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function toUtcIso(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const normalized = /(?:Z|[+-]\d{2}:\d{2})$/.test(trimmed) ? trimmed : `${trimmed}Z`;
  const parsed = Date.parse(normalized);
  if (!Number.isFinite(parsed)) return null;
  return new Date(parsed).toISOString();
}

export function isForecastStale(fetchedAt: string, now = new Date()): boolean {
  const fetchedMs = Date.parse(fetchedAt);
  if (!Number.isFinite(fetchedMs)) return true;
  const ageMs = now.getTime() - fetchedMs;
  return ageMs > MAX_FORECAST_AGE_MS || ageMs < -5 * 60 * 1000;
}

export function classifyHourCloudLayer(hour: VisibilityHour): CloudLayerStatus {
  // Never infer cloud layer height from surface cloud percentage or humidity alone.
  // Require pressure-level cloud cover at the viewpoint elevation (~850 hPa ≈ 1,500 m).
  if (hour.cloud850Pct === null) return null;

  if (
    hour.cloud850Pct >= 50
    || (hour.cloud850Pct >= 35 && hour.humidity850Pct !== null && hour.humidity850Pct >= 85)
  ) {
    return 'in_cloud';
  }

  if (
    hour.humidity850Pct !== null
    && hour.lowCloudPct !== null
    && hour.lowCloudPct >= 35
    && hour.cloud850Pct < 25
    && hour.humidity850Pct < 80
    && (hour.cloud800Pct === null || hour.cloud800Pct < 35)
    && (hour.visibilityMeters === null || hour.visibilityMeters >= 8000)
  ) {
    return 'clouds_below';
  }

  return null;
}

export function evaluateVisibilityWindow(hours: VisibilityHour[], stale = false): VisibilityWindow {
  if (stale || hours.length === 0) {
    return { verdict: 'insufficient_data', cloudLayer: null, hours };
  }

  const hoursWithVisibility = hours.filter((h) => h.visibilityMeters !== null);
  const hoursWithLowCloud = hours.filter((h) => h.lowCloudPct !== null);
  const hoursWithPressure = hours.filter((h) => h.cloud850Pct !== null);
  const minUsableHours = Math.ceil(hours.length / 2);

  const layerStatuses = hours.map(classifyHourCloudLayer);
  const anyInCloud = layerStatuses.some((status) => status === 'in_cloud');
  const anyCloudsBelow = layerStatuses.some((status) => status === 'clouds_below');

  const minVisibility = hoursWithVisibility.length > 0
    ? Math.min(...hoursWithVisibility.map((h) => h.visibilityMeters!))
    : null;
  const maxLowCloud = hoursWithLowCloud.length > 0
    ? Math.max(...hoursWithLowCloud.map((h) => h.lowCloudPct!))
    : null;
  const maxPrecipMm = hours.some((h) => h.precipitationMm !== null)
    ? Math.max(...hours.filter((h) => h.precipitationMm !== null).map((h) => h.precipitationMm!))
    : null;
  const maxPrecipProb = hours.some((h) => h.precipitationProbPct !== null)
    ? Math.max(...hours.filter((h) => h.precipitationProbPct !== null).map((h) => h.precipitationProbPct!))
    : null;

  const cloudLayer: CloudLayerStatus = anyInCloud
    ? 'in_cloud'
    : anyCloudsBelow && !anyInCloud
      ? 'clouds_below'
      : null;

  const hasEnoughCoreSignals =
    hoursWithVisibility.length >= minUsableHours
    || (hoursWithPressure.length >= minUsableHours && hoursWithLowCloud.length >= minUsableHours);

  if (!hasEnoughCoreSignals) {
    return { verdict: 'insufficient_data', cloudLayer: null, hours };
  }

  const lowCloudsConfirmedBelow = hours.every((hour, index) => {
    if (hour.lowCloudPct === null || hour.lowCloudPct < 35) return true;
    return layerStatuses[index] === 'clouds_below';
  });

  if (
    anyInCloud
    || (minVisibility !== null && minVisibility < 5000)
    || (maxPrecipMm !== null && maxPrecipMm >= 0.3)
    || (maxPrecipProb !== null && maxPrecipProb >= 45)
    || (maxLowCloud !== null && maxLowCloud >= 55 && !lowCloudsConfirmedBelow)
  ) {
    return { verdict: 'fog_risk', cloudLayer, hours };
  }

  if (
    (minVisibility !== null && minVisibility < 10000)
    || (maxLowCloud !== null && maxLowCloud >= 35 && !lowCloudsConfirmedBelow)
  ) {
    return { verdict: 'fog_risk', cloudLayer, hours };
  }

  // Only emit 'good' when we have positive visibility or pressure-level confirmation.
  if (minVisibility !== null && minVisibility >= 10000) {
    return { verdict: 'good', cloudLayer, hours };
  }

  if (hoursWithPressure.length >= minUsableHours && hoursWithLowCloud.length >= minUsableHours) {
    return { verdict: 'good', cloudLayer, hours };
  }

  return { verdict: 'insufficient_data', cloudLayer: null, hours };
}

export function normalizeVisibilityHours(payload: OpenMeteoVisibilityResponse): VisibilityHour[] {
  const times = payload.hourly?.time;
  if (!Array.isArray(times) || times.length === 0) return [];
  const hourly = payload.hourly!;
  const result: VisibilityHour[] = [];

  for (let i = 0; i < times.length; i++) {
    const rawTime = times[i];
    if (typeof rawTime !== 'string') continue;
    const iso = toUtcIso(rawTime);
    if (!iso) continue;

    result.push({
      time: iso,
      visibilityMeters: readFiniteNumber(hourly.visibility, i),
      lowCloudPct: readFiniteNumber(hourly.cloud_cover_low, i),
      midCloudPct: readFiniteNumber(hourly.cloud_cover_mid, i),
      highCloudPct: readFiniteNumber(hourly.cloud_cover_high, i),
      precipitationMm: readFiniteNumber(hourly.precipitation, i),
      precipitationProbPct: readFiniteNumber(hourly.precipitation_probability, i),
      windSpeedKmh: readFiniteNumber(hourly.wind_speed_10m, i),
      cloud850Pct: readFiniteNumber(hourly.cloud_cover_850hPa, i),
      cloud800Pct: readFiniteNumber(hourly.cloud_cover_800hPa, i),
      humidity850Pct: readFiniteNumber(hourly.relative_humidity_850hPa, i),
      humidity800Pct: readFiniteNumber(hourly.relative_humidity_800hPa, i),
    });
  }

  return result;
}

export function selectNextSunrise(
  sunrises: string[] | undefined,
  now = new Date(),
): { sunriseTime: string; madeiraDate: string; isTomorrow: boolean } | null {
  if (!Array.isArray(sunrises) || sunrises.length === 0) return null;
  const nowMs = now.getTime();
  const todayMadeira = madeiraDate(now);

  for (const raw of sunrises) {
    if (typeof raw !== 'string') continue;
    const iso = toUtcIso(raw);
    if (!iso) continue;
    const sunriseMs = Date.parse(iso);
    if (sunriseMs > nowMs) {
      const sunriseMadeiraDate = madeiraDate(new Date(sunriseMs));
      return {
        sunriseTime: iso,
        madeiraDate: sunriseMadeiraDate,
        isTomorrow: sunriseMadeiraDate > todayMadeira,
      };
    }
  }

  return null;
}

export function buildViewpointVisibilityForecast(
  config: ViewpointVisibilityConfig,
  payload: OpenMeteoVisibilityResponse,
  options?: { now?: Date; fetchedAt?: string },
): ViewpointVisibilityForecast {
  const now = options?.now ?? new Date();
  const fetchedAt = options?.fetchedAt ?? now.toISOString();
  const stale = isForecastStale(fetchedAt, now);
  const allHours = normalizeVisibilityHours(payload);

  // Next 4 hours starting from the current UTC hour slot.
  const currentHourMs = Math.floor(now.getTime() / 3_600_000) * 3_600_000;
  const nextHourSlices = allHours
    .filter((hour) => {
      const ms = Date.parse(hour.time);
      return ms >= currentHourMs && ms < currentHourMs + 4 * 3_600_000;
    })
    .slice(0, 4);

  const nextHours = evaluateVisibilityWindow(nextHourSlices, stale);

  // Next upcoming sunrise (today if upcoming, otherwise tomorrow in Atlantic/Madeira).
  const upcomingSunrise = selectNextSunrise(payload.daily?.sunrise, now);
  let sunriseSlices: VisibilityHour[] = [];

  if (upcomingSunrise) {
    const sunriseHourMs = Math.floor(Date.parse(upcomingSunrise.sunriseTime) / 3_600_000) * 3_600_000;
    const windowStartMs = sunriseHourMs - 3_600_000;
    const windowEndMs = sunriseHourMs + 2 * 3_600_000;
    sunriseSlices = allHours
      .filter((hour) => {
        const ms = Date.parse(hour.time);
        return ms >= windowStartMs && ms <= windowEndMs;
      })
      .slice(0, 4);
  }

  const sunriseEval = evaluateVisibilityWindow(sunriseSlices, stale || !upcomingSunrise);
  const nextSunrise: SunriseVisibilityWindow = {
    ...sunriseEval,
    sunriseTime: upcomingSunrise?.sunriseTime ?? null,
    madeiraDate: upcomingSunrise?.madeiraDate ?? null,
    isTomorrow: upcomingSunrise?.isTomorrow ?? false,
  };

  return {
    slug: config.slug,
    source: 'Open-Meteo',
    fetchedAt,
    evaluatedAt: now.toISOString(),
    stale,
    elevationMeters: config.elevationMeters,
    modelElevationMeters: typeof payload.elevation === 'number' && Number.isFinite(payload.elevation)
      ? Math.round(payload.elevation)
      : null,
    nextHours,
    nextSunrise,
  };
}

export function formatMadeiraDateTime(iso: string, intlLocale: string): string {
  return new Intl.DateTimeFormat(intlLocale, {
    timeZone: MADEIRA_TIME_ZONE,
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(iso));
}

export function formatMadeiraDate(iso: string, intlLocale: string): string {
  return new Intl.DateTimeFormat(intlLocale, {
    timeZone: MADEIRA_TIME_ZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(new Date(iso));
}

export function formatMadeiraHour(iso: string, intlLocale: string): string {
  return new Intl.DateTimeFormat(intlLocale, {
    timeZone: MADEIRA_TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(iso));
}

export function formatVisibilityDistance(meters: number | null, unitKm: string, unitM: string): string | null {
  if (meters === null || !Number.isFinite(meters) || meters < 0) return null;
  if (meters < 1000) return `${Math.round(meters)} ${unitM}`;
  const km = meters / 1000;
  return km >= 10 ? `${Math.round(km)} ${unitKm}` : `${km.toFixed(1)} ${unitKm}`;
}
