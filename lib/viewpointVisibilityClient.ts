import { isForecastStale, type ViewpointVisibilityForecast } from './visibilityForecast';

export function isUsableVisibilityForecast(forecast: ViewpointVisibilityForecast | null, slug: string, now = new Date()): forecast is ViewpointVisibilityForecast {
  if (!forecast || forecast.slug !== slug || forecast.stale || isForecastStale(forecast.fetchedAt, now)) return false;
  const sunrise = forecast.nextSunrise.sunriseTime;
  return !sunrise || Date.parse(sunrise) > now.getTime();
}

export async function fetchViewpointVisibility(slug: string, lifetime: AbortSignal, timeoutMs = 8000): Promise<ViewpointVisibilityForecast> {
  const request = new AbortController();
  const cancel = () => request.abort(lifetime.reason);
  if (lifetime.aborted) cancel();
  else lifetime.addEventListener('abort', cancel, { once: true });
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const load = async () => {
      const response = await fetch(`/api/viewpoint-visibility/${encodeURIComponent(slug)}`, { signal: request.signal });
      if (!response.ok) throw new Error('Forecast unavailable');
      const forecast = await response.json() as ViewpointVisibilityForecast;
      if (!isUsableVisibilityForecast(forecast, slug)) throw new Error('Forecast is no longer current');
      return forecast;
    };
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        reject(new Error('Forecast request timed out'));
        request.abort();
      }, timeoutMs);
    });
    return await Promise.race([load(), timeout]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
    lifetime.removeEventListener('abort', cancel);
  }
}
