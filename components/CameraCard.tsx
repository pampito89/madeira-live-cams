import tileStyles from "../styles/catalogTiles.module.css";
import { useText } from '../lib/i18n/TranslationProvider';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useMessages } from '../lib/i18n/useMessages';
import { cameraPreviewLabel, cameraPreviewUnavailableLabel, translateCameraLabel } from '../lib/i18n/cameraUi';
import { getLocalizedCamera, type Camera } from './cameraData';

const SNAPSHOT_REFRESH_MS = 300_000;

export default function CameraCard({ camera }: {
    camera: Camera;
}) {
    const { translate: localize, language } = useText();
    const { locale, siteLocale, messages } = useMessages();
    const displayCamera = getLocalizedCamera(camera, locale);
    const [snapshotBucket, setSnapshotBucket] = useState<number | null>(null);
    const [snapshotFailed, setSnapshotFailed] = useState(false);
    const isSnapshotCamera = !camera.youtubeId && (camera.sourceUrl.includes('netmadeira.com/webcams-madeira/') || camera.sourceUrl.includes('worldcam.eu/'));
    useEffect(() => {
        setSnapshotFailed(false);
        if (!isSnapshotCamera)
            return;
        const interval = window.setInterval(() => {
            if (document.visibilityState !== 'visible')
                return;
            setSnapshotFailed(false);
            setSnapshotBucket(Math.floor(Date.now() / SNAPSHOT_REFRESH_MS));
        }, SNAPSHOT_REFRESH_MS);
        return () => window.clearInterval(interval);
    }, [camera.id, isSnapshotCamera]);
    // A distinct path isolates each camera even when a CDN ignores query strings.
    const snapshotPath = `/api/camera-snapshot/${encodeURIComponent(camera.id)}`;
    const snapshotUrl = snapshotBucket === null ? snapshotPath : `${snapshotPath}?t=${snapshotBucket}`;
    const previewLabel = cameraPreviewLabel(siteLocale);
    const region = translateCameraLabel(siteLocale, displayCamera.region);
    const cameraHref = `/cameras/${camera.id}`;
    return <article className={tileStyles.camera + " flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface1 transition-colors hover:border-hairlineStrong hover:bg-surface2"}>
      <div className="h-48 overflow-hidden bg-surface3">
        {camera.youtubeId ? <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${camera.youtubeId}?autoplay=0&mute=1`} title={localize(`${localize(displayCamera.name)} ${messages.cameraCard.liveStreamTitleSuffix}`)} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/> : <div className="relative h-full overflow-hidden bg-gradient-to-br from-surface2 via-surface3 to-canvas">
          {isSnapshotCamera && !snapshotFailed && <img src={snapshotUrl} alt={localize(`${localize(displayCamera.name)} — ${previewLabel}`)} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" onError={() => setSnapshotFailed(true)}/>}
          <div className="absolute inset-0 bg-black/45"/>
          <div className="absolute left-3 right-3 top-3 z-10 flex items-center justify-between gap-2">
            {isSnapshotCamera && !snapshotFailed ? <div className="rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[10px] font-medium text-ink backdrop-blur">{localize(previewLabel)}</div> : <span />}
            {typeof camera.altitudeMeters === 'number' && <div className="rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 font-mono text-[10px] tabular-nums text-inkMuted backdrop-blur">{camera.altitudeMeters} m</div>}
          </div>
          <div className="relative z-10 flex h-full flex-col items-center justify-end gap-3 p-4 text-center">
            {(!isSnapshotCamera || snapshotFailed) && <span role="status" className="max-w-[220px] text-xs font-medium text-inkMuted">{isSnapshotCamera ? cameraPreviewUnavailableLabel(siteLocale) : localize(messages.cameraCard.streamOnSource)}</span>}
            <Link href={cameraHref} locale={language} className="rounded-lg border border-hairlineStrong bg-surface1/90 px-3 py-2 text-xs font-medium text-ink backdrop-blur transition hover:border-accent hover:bg-surface2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60">{localize(messages.cameraCard.openLiveCamera)}</Link>
          </div>
        </div>}
      </div>
      <div className="flex items-center justify-between gap-2 p-3.5">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-ink">
            <Link href={cameraHref} locale={language} className="transition hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60">{localize(displayCamera.name)}</Link>
          </h3>
          <p className="truncate text-xs text-inkSubtle">{localize(region)}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {camera.youtubeId && typeof camera.altitudeMeters === 'number' ? <span className="rounded-full border border-hairline bg-surface2 px-2 py-0.5 font-mono text-[11px] tabular-nums text-inkMuted">{camera.altitudeMeters} m</span> : null}
          <Link href={cameraHref} locale={language} className="whitespace-nowrap rounded-lg border border-hairline bg-surface2 px-2.5 py-1 text-xs font-medium text-inkMuted transition hover:border-accent hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60">{localize(messages.cameraCard.watchDetails)} →</Link>
        </div>
      </div>
    </article>;
}
