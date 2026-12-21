import React, { useEffect, useRef } from 'react';

export default function HeroBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = !('IntersectionObserver' in window);

    function syncPlayback() {
      if (!video) return;
      if (reducedMotion.matches || !visible || document.hidden) {
        video.pause();
        return;
      }
      if (!video.hasAttribute('src')) video.src = '/hero/bg.mp4';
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
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <video
        ref={videoRef}
        muted
        playsInline
        loop
        preload="none"
        poster="/hero/poster.webp"
        className="h-full w-full object-cover object-center opacity-80 motion-reduce:hidden"
      />
      <div
        className="hidden h-full w-full bg-cover bg-center opacity-75 motion-reduce:block"
        style={{ backgroundImage: "url('/hero/poster.webp')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-canvas/55 via-canvas/35 to-canvas" />
    </div>
  );
}
