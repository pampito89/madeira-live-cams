import { useEffect, useId, useRef, useState } from 'react';
import type { Locale } from '../lib/i18n/config';
import { madeiraGreeting } from '../lib/i18n/madeiraGreeting';
import { drawMadeiraGreeting } from '../lib/madeiraGreetingArtwork';
import styles from '../styles/madeiraGreeting.module.css';

const VARIANTS = [
  {
    layout: 'stacked' as const,
    className: styles.artMobile,
    viewBox: '-40 -20 1280 616',
    clipTransform: 'scale(.00083333333333 .00178571428571)',
  },
  {
    layout: 'inline' as const,
    className: styles.artDesktop,
    viewBox: '-40 -20 3400 376',
    clipTransform: 'scale(.00030120481928 .003125)',
  },
];

function GreetingVideo({ paused, onPlayed }: { paused: boolean; onPlayed: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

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
    <video
      ref={videoRef}
      muted
      playsInline
      loop
      preload="none"
      poster="/hello-madeira/poster.webp"
      onPlaying={onPlayed}
    />
  );
}

export default function MadeiraGreeting({ locale }: { locale: Locale }) {
  const { lines, pause, play } = madeiraGreeting[locale];
  const label = lines.join(' ');
  const id = useId();
  const [paused, setPaused] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  return (
    <div className={styles.banner}>
      <div role="img" aria-label={label}>
        {VARIANTS.map(variant => {
          const outline = drawMadeiraGreeting(locale, variant.layout);
          const shapeId = `${id}-${variant.layout}-shape`;
          const clipId = `${id}-${variant.layout}-clip`;
          const edgeId = `${id}-${variant.layout}-edge`;
          const edge = `url(#${edgeId})`;

          return (
            <div key={variant.layout} className={`${styles.art} ${variant.className}`} aria-hidden="true">
              <svg className={styles.outline} viewBox={variant.viewBox}>
                <defs>
                  <path id={shapeId} fillRule="evenodd" d={outline} />
                  <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                    <path clipRule="evenodd" transform={variant.clipTransform} d={outline} />
                  </clipPath>
                  <linearGradient id={edgeId} x2="0" y2="1">
                    <stop stopColor="#ffffff" />
                    <stop offset=".48" stopColor="#ffbf9b" />
                    <stop offset="1" stopColor="#ff806d" />
                  </linearGradient>
                </defs>
                <g strokeLinejoin="round" fill="#0a1c2a">
                  <use href={`#${shapeId}`} stroke="#0a1c2a" strokeWidth="31" y="13" />
                  <use href={`#${shapeId}`} stroke={edge} strokeWidth="17" y="12" />
                  <use href={`#${shapeId}`} stroke="#0a1c2a" strokeWidth="19" />
                  <use href={`#${shapeId}`} stroke="#ffffff" strokeWidth="7" />
                </g>
              </svg>
              <div className={styles.footage} style={{ clipPath: `url("#${clipId}")` }}>
                <GreetingVideo paused={paused} onPlayed={() => setHasPlayed(true)} />
              </div>
            </div>
          );
        })}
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
