import { useText } from '../lib/i18n/TranslationProvider';
import { useEffect, useState } from 'react';
type Point = {
    name: string;
    latitude: number;
    longitude: number;
};
type Resolution = {
    input: string;
    point: Point | null;
    error: string;
};
export function useCustomDayPoint(input: string, active: boolean) {
    const { translate: localize, language: translationLanguage, format: localizeFormat } = useText();
    const [result, setResult] = useState<Resolution | null>(null);
    const [attempt, setAttempt] = useState(0);
    const value = input.trim();
    useEffect(() => {
        if (!active || !value)
            return;
        const controller = new AbortController();
        const timer = setTimeout(async () => {
            try {
                const response = await fetch('/api/resolve-route-point', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ url: value }),
                    signal: controller.signal,
                });
                const data = await response.json() as Partial<Point> & {
                    error?: string;
                };
                if (!response.ok || !data.name || typeof data.latitude !== 'number' || typeof data.longitude !== 'number'
                    || !Number.isFinite(data.latitude) || !Number.isFinite(data.longitude)
                    || Math.abs(data.latitude) > 90 || Math.abs(data.longitude) > 180) {
                    throw new Error(data.error || 'Unable to resolve the Google Maps link.');
                }
                if (!controller.signal.aborted)
                    setResult({ input: value, point: data as Point, error: '' });
            }
            catch (error) {
                if (!controller.signal.aborted)
                    setResult({ input: value, point: null, error: error instanceof Error ? error.message : 'Unable to resolve the Google Maps link.' });
            }
        }, 500);
        return () => { clearTimeout(timer); controller.abort(); };
    }, [value, active, attempt]);
    // An edited input must never use the previous place while its lookup is pending.
    const current = active && value && result?.input === value ? result : null;
    const point = current?.point ?? null;
    return {
        point,
        coordinates: point ? [point.latitude, point.longitude] as [
            number,
            number
        ] : null,
        loading: Boolean(active && value && !current),
        error: current?.error ?? '',
        retry: () => { setResult(null); setAttempt((previous) => previous + 1); },
    };
}
type Props = {
    id: string;
    value: string;
    onChange: (value: string) => void;
    onAdd: () => void;
    isAdded: boolean;
    locale: 'en' | 'uk';
    resolution: ReturnType<typeof useCustomDayPoint>;
};
export default function CustomDayPoint({ id, value, onChange, onAdd, isAdded, locale, resolution }: Props) {
    const { translate: localize, language: translationLanguage, format: localizeFormat } = useText();
    const [clipboardError, setClipboardError] = useState(false);
    const ukrainian = locale === 'uk';
    const addLabel = ukrainian ? 'Додати точку до маршруту дня' : 'Add point to day route';
    return <div className="mt-4">
    <label htmlFor={id} className="text-sm font-semibold text-ink">{localize(ukrainian ? 'Посилання Google Maps або координати' : 'Google Maps link or coordinates')}</label>
    <div className="mt-1.5 flex items-stretch gap-2">
      <div className="relative min-w-0 flex-1">
        <input id={id} value={value} onChange={(event) => { setClipboardError(false); onChange(event.target.value); }} placeholder={localize("https://maps.app.goo.gl/...")} autoComplete="off" spellCheck={false} aria-invalid={Boolean(resolution.error)} aria-describedby={`${id}-status`} className="min-h-11 w-full rounded-lg border border-hairlineStrong bg-surface1 py-2 pl-3 pr-11 text-sm font-medium text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"/>
        <button type="button" onClick={async () => {
            try {
                onChange(await navigator.clipboard.readText());
                setClipboardError(false);
            }
            catch {
                setClipboardError(true);
            }
        }} aria-label={localize(ukrainian ? 'Вставити' : 'Paste')} title={localize(ukrainian ? 'Вставити' : 'Paste')} className="absolute inset-y-1 right-1 flex w-9 items-center justify-center rounded-md text-base text-accent hover:bg-accentHover/10">{localize("\uD83D\uDCCB")}</button>
      </div>
      <button type="button" onClick={onAdd} disabled={!resolution.point || resolution.loading} aria-label={localize(addLabel)} title={localize(addLabel)} className="flex min-h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-xl font-bold text-white transition hover:bg-accentHover focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40">{localize("+")}</button>
    </div>
    <p id={`${id}-status`} role="status" className={`mt-2 break-words text-xs ${resolution.error ? 'text-red-600' : 'text-inkSubtle'}`}>
      {localize(resolution.loading ? (ukrainian ? 'Перевіряємо точку…' : 'Looking up the point…')
            : resolution.error ? resolution.error
                : resolution.point ? `${isAdded ? (ukrainian ? 'Точку додано до маршруту дня' : 'Point added to the day route') : (ukrainian ? 'Точку знайдено — натисніть +, щоб додати її до маршруту дня' : 'Point found — press + to add it to the day route')}: ${resolution.point.name} (${resolution.point.latitude}, ${resolution.point.longitude})`
                    : (ukrainian ? 'Вставте коротке або повне посилання Google Maps чи координати, а потім натисніть +.' : 'Paste a short or full Google Maps link or coordinates, then press +.'))}
    </p>
    {localize(resolution.error && <button type="button" onClick={resolution.retry} className="mt-1 min-h-11 text-sm font-semibold text-accent">{localize(ukrainian ? 'Спробувати ще раз' : 'Try again')}</button>)}
    {localize(clipboardError && <p role="status" className="mt-2 text-xs text-red-600">{localize(ukrainian ? 'Не вдалося прочитати буфер обміну. Вставте посилання вручну в поле.' : 'Clipboard unavailable. Paste the link into the field manually.')}</p>)}
  </div>;
}
