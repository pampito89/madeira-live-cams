import { useEffect, useRef, useState } from 'react';

const REFRESH_MS = 300_000;

// Keep the SSR image and its cache key until a refresh is actually due.
export function useSnapshotRefresh(id: string, enabled: boolean) {
  const frame = useRef<HTMLDivElement>(null);
  const [refresh, setRefresh] = useState<{ id: string; bucket: number } | null>(null);
  useEffect(() => {
    setRefresh(null);
    const node = frame.current;
    if (!enabled || !node) return;
    let visible = typeof IntersectionObserver === 'undefined';
    let due = Date.now() + REFRESH_MS;
    let timer: number | undefined;
    function schedule() {
      window.clearTimeout(timer);
      if (!visible || document.hidden) return;
      const now = Date.now();
      if (now >= due) {
        setRefresh({ id, bucket: Math.floor(now / REFRESH_MS) });
        due = now + REFRESH_MS;
      }
      timer = window.setTimeout(schedule, due - now);
    }
    const observer = visible ? null : new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting;
      schedule();
    });
    observer?.observe(node);
    document.addEventListener('visibilitychange', schedule);
    schedule();
    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [enabled, id]);

  const bucket = refresh?.id === id ? refresh.bucket : null;
  const path = `/api/camera-snapshot/${encodeURIComponent(id)}`;
  return { frame, url: bucket === null ? path : `${path}?t=${bucket}` };
}
