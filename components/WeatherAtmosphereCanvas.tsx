import React, { useEffect, useRef } from 'react';

export type WeatherAnimMode = 'sun' | 'waterfalls' | 'fog' | 'wind' | 'storm';

type Particle = {
  x: number;
  y: number;
  r?: number;
  len?: number;
  vx: number;
  vy?: number;
  a: number;
  curve?: number;
  phase?: number;
};

function createParticles(mode: WeatherAnimMode, w: number, h: number): Particle[] {
  const list: Particle[] = [];
  if (mode === 'sun') {
    for (let i = 0; i < 34; i++) {
      const bokeh = i < 8;
      list.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: bokeh ? 10 + Math.random() * 22 : 1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * (bokeh ? 0.12 : 0.25),
        vy: -0.08 - Math.random() * (bokeh ? 0.12 : 0.25),
        a: bokeh ? 0.03 + Math.random() * 0.05 : 0.18 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
      });
    }
  } else if (mode === 'waterfalls' || mode === 'storm') {
    const count = mode === 'storm' ? 105 : 70;
    for (let i = 0; i < count; i++) {
      const depth = 0.4 + Math.random() * 0.8;
      list.push({
        x: Math.random() * (w + 120),
        y: Math.random() * h,
        len: (mode === 'storm' ? 16 : 12) * depth,
        vx: mode === 'storm' ? -4.2 * depth : -0.6 * depth,
        vy: (mode === 'storm' ? 14 : 9.5) * depth,
        a: 0.12 + depth * 0.26,
      });
    }
  } else if (mode === 'fog') {
    for (let i = 0; i < 9; i++) {
      list.push({
        x: Math.random() * w,
        y: h * (0.25 + Math.random() * 0.65),
        r: 90 + Math.random() * 140,
        vx: (Math.random() > 0.5 ? 1 : -1) * (0.15 + Math.random() * 0.25),
        a: 0.05 + Math.random() * 0.06,
      });
    }
  } else if (mode === 'wind') {
    for (let i = 0; i < 16; i++) {
      list.push({
        x: Math.random() * w,
        y: Math.random() * h,
        len: 80 + Math.random() * 140,
        vx: 4.5 + Math.random() * 5.5,
        a: 0.08 + Math.random() * 0.16,
        curve: (Math.random() - 0.5) * 18,
      });
    }
  }
  return list;
}

export default function WeatherAtmosphereCanvas({ mode }: { mode: WeatherAnimMode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let particles: Particle[] = [];
    let lightningAlpha = 0;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.floor(rect.width * dpr));
      const targetH = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH || particles.length === 0) {
        canvas.width = targetW;
        canvas.height = targetH;
        particles = createParticles(mode, rect.width || 800, rect.height || 300);
      }
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);

    const draw = () => {
      resize();
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const w = rect.width || 800;
      const h = rect.height || 300;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const t = performance.now() * 0.001;

      if (mode === 'sun') {
        const sx = w * 0.88;
        const sy = h * 0.12;
        const pulse = 1 + Math.sin(t * 0.9) * 0.06;

        // Warm atmospheric sky wash
        const sky = ctx.createRadialGradient(sx, sy, 12, sx, sy, Math.max(w, h) * 0.78 * pulse);
        sky.addColorStop(0, 'rgba(253, 224, 71, 0.28)');
        sky.addColorStop(0.22, 'rgba(245, 158, 11, 0.15)');
        sky.addColorStop(0.55, 'rgba(217, 119, 6, 0.05)');
        sky.addColorStop(1, 'rgba(10, 11, 14, 0)');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Volumetric diagonal sun rays (crepuscular shafts)
        const rayAngles = [-0.28, -0.05, 0.22, 0.48];
        rayAngles.forEach((baseAngle, idx) => {
          const sway = Math.sin(t * 0.45 + idx * 1.4) * 0.04;
          const angle = Math.PI * 0.72 + baseAngle + sway;
          const rayLen = Math.max(w, h) * 1.1;
          const spread = 0.09 + (idx % 2) * 0.04;
          const x1 = sx + Math.cos(angle - spread) * rayLen;
          const y1 = sy + Math.sin(angle - spread) * rayLen;
          const x2 = sx + Math.cos(angle + spread) * rayLen;
          const y2 = sy + Math.sin(angle + spread) * rayLen;

          const rg = ctx.createLinearGradient(sx, sy, (x1 + x2) * 0.5, (y1 + y2) * 0.5);
          const alpha = 0.055 + Math.sin(t * 0.7 + idx) * 0.025;
          rg.addColorStop(0, `rgba(254, 240, 138, ${alpha * 1.8})`);
          rg.addColorStop(0.5, `rgba(251, 191, 36, ${alpha})`);
          rg.addColorStop(1, 'rgba(245, 158, 11, 0)');

          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.closePath();
          ctx.fill();
        });

        // Subtle Atlantic sun-glint shimmer along bottom-right
        for (let i = 0; i < 6; i++) {
          const gx = w * (0.55 + i * 0.07) + Math.sin(t * 1.4 + i) * 12;
          const gy = h - 10 - (i % 3) * 6;
          const gw = 28 + Math.sin(t * 2 + i * 1.7) * 12;
          const sg = ctx.createLinearGradient(gx - gw, gy, gx + gw, gy);
          sg.addColorStop(0, 'rgba(253, 224, 71, 0)');
          sg.addColorStop(0.5, 'rgba(253, 224, 71, 0.16)');
          sg.addColorStop(1, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = sg;
          ctx.fillRect(gx - gw, gy, gw * 2, 1.5);
        }

        // Warm bokeh & floating light motes
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy ?? 0;
          if (p.y < -30) {
            p.y = h + 20;
            p.x = Math.random() * w;
          }
          const shimmer = 0.75 + Math.sin(t * 1.8 + (p.phase ?? 0)) * 0.25;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r ?? 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(253, 224, 71, ${p.a * shimmer})`;
          ctx.fill();
        }
      } else if (mode === 'waterfalls' || mode === 'storm') {
        if (mode === 'storm') {
          if (Math.random() < 0.008) lightningAlpha = 0.24;
          if (lightningAlpha > 0.005) {
            const lg = ctx.createRadialGradient(w * 0.78, h * 0.15, 10, w * 0.78, h * 0.15, w * 0.7);
            lg.addColorStop(0, `rgba(165, 180, 252, ${lightningAlpha})`);
            lg.addColorStop(1, 'rgba(94, 106, 210, 0)');
            ctx.fillStyle = lg;
            ctx.fillRect(0, 0, w, h);
            lightningAlpha *= 0.88;
          }
        } else {
          const mg = ctx.createRadialGradient(w * 0.8, h * 0.95, 10, w * 0.8, h * 0.95, 220);
          mg.addColorStop(0, 'rgba(96, 165, 250, 0.22)');
          mg.addColorStop(1, 'rgba(59, 130, 246, 0)');
          ctx.fillStyle = mg;
          ctx.fillRect(0, 0, w, h);
        }

        ctx.lineCap = 'round';
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy ?? 10;
          if (p.y > h + 20) {
            p.y = -20;
            p.x = Math.random() * (w + 120);
          }
          if (p.x < -40) p.x = w + 40;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.1, p.y + (p.len ?? 12));
          ctx.strokeStyle = `rgba(147, 197, 253, ${p.a})`;
          ctx.lineWidth = mode === 'storm' ? 1.3 : 1.1;
          ctx.stroke();
        }
      } else if (mode === 'fog') {
        for (const p of particles) {
          const r = p.r ?? 100;
          p.x += p.vx;
          if (p.x > w + r) p.x = -r;
          if (p.x < -r) p.x = w + r;
          const fg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
          fg.addColorStop(0, `rgba(203, 213, 225, ${p.a})`);
          fg.addColorStop(1, 'rgba(148, 163, 184, 0)');
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (mode === 'wind') {
        for (const p of particles) {
          const len = p.len ?? 100;
          p.x += p.vx;
          if (p.x > w + 40) {
            p.x = -len - 20;
            p.y = Math.random() * h;
          }
          const grad = ctx.createLinearGradient(p.x, p.y, p.x + len, p.y);
          grad.addColorStop(0, 'rgba(147, 197, 253, 0)');
          grad.addColorStop(0.5, `rgba(147, 197, 253, ${p.a})`);
          grad.addColorStop(1, 'rgba(147, 197, 253, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.quadraticCurveTo(p.x + len * 0.5, p.y + (p.curve ?? 0), p.x + len, p.y);
          ctx.stroke();
        }
      }

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
