import { useEffect, useId, useRef, useState } from 'react';
import type { Locale } from '../lib/i18n/config';
import { madeiraGreeting } from '../lib/i18n/madeiraGreeting';
import { drawMadeiraGreeting } from '../lib/madeiraGreetingArtwork';
import styles from '../styles/madeiraGreeting.module.css';

export default function MadeiraGreeting({ locale }: { locale: Locale }) {
  const { lines, pause, play } = madeiraGreeting[locale];
  const { outline, wingX } = drawMadeiraGreeting(locale);
  const label = lines.join(' ');
  const id = useId();
  const shapeId = `${id}-shape`;
  const clipId = `${id}-clip`;
  const edgeId = `${id}-edge`;
  const wingId = `${id}-wing`;
  const edge = `url(#${edgeId})`;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || paused) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = !('IntersectionObserver' in window);

    function syncPlayback() {
      if (!video) return;
      if (reducedMotion.matches || !visible || document.hidden) {
        video.pause();
        return;
      }
      if (!video.hasAttribute('src')) video.src = '/hello-madeira/flight.mp4';
      video.muted = true;
      video.play().catch(() => {});
    }

    const observer = visible ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer?.observe(video);
    reducedMotion.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      observer?.disconnect();
      reducedMotion.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [paused]);

  return (
    <div className={styles.banner}>
      <div className={styles.art} role="img" aria-label={label}>
        <svg className={styles.outline} aria-hidden="true" viewBox="-40 -20 1280 616">
          <defs>
            <path id={shapeId} fillRule="evenodd" d={outline} />
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path clipRule="evenodd" transform="scale(.00083333333333 .00178571428571)" d={outline} />
            </clipPath>
            <linearGradient id={edgeId} x2="0" y2="1">
              <stop stopColor="#fffadf" />
              <stop offset=".48" stopColor="#ffbf9b" />
              <stop offset="1" stopColor="#ff4599" />
            </linearGradient>
            <path id={wingId} fill={edge} d="M0 79H107V93H24ZM20 106H107V120H44ZM40 133H107V147H64Z" />
          </defs>
          <use href={`#${wingId}`} x={wingX} />
          <use href={`#${wingId}`} x={wingX} transform="translate(1200 0) scale(-1 1)" />
          <g strokeLinejoin="round" fill="#260f38">
            <use href={`#${shapeId}`} stroke="#1b0c2e" strokeWidth="31" y="13" />
            <use href={`#${shapeId}`} stroke={edge} strokeWidth="17" y="12" />
            <use href={`#${shapeId}`} stroke="#210c36" strokeWidth="19" />
            <use href={`#${shapeId}`} stroke="#fff4dd" strokeWidth="9" />
          </g>
        </svg>
        <div className={styles.footage} style={{ clipPath: `url("#${clipId}")` }} aria-hidden="true">
          <video ref={videoRef} muted playsInline loop preload="none" poster="/hello-madeira/poster.webp" onPlaying={() => setHasPlayed(true)} />
        </div>
      </div>
      {hasPlayed && (
        <button
          className={styles.motionToggle}
          type="button"
          aria-label={paused ? play : pause}
          title={paused ? play : pause}
          onClick={() => setPaused(current => !current)}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
            <path d={paused ? 'M5 3l8 5-8 5z' : 'M4 3h3v10H4zm5 0h3v10H9z'} />
          </svg>
        </button>
      )}
    </div>
  );
}
