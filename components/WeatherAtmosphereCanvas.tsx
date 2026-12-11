import React from 'react';

export type WeatherAnimMode = 'sun' | 'night' | 'cloudy' | 'waterfalls' | 'fog' | 'wind' | 'storm';

const AURORA_THEMES: Record<WeatherAnimMode, { blob1: string; blob2: string; opacity1: string; opacity2: string }> = {
  sun: { blob1: '#f59e0b', blob2: '#fbbf24', opacity1: 'opacity-40', opacity2: 'opacity-25' },
  night: { blob1: '#312e81', blob2: '#5e6ad2', opacity1: 'opacity-45', opacity2: 'opacity-25' },
  cloudy: { blob1: '#475569', blob2: '#334155', opacity1: 'opacity-45', opacity2: 'opacity-30' },
  waterfalls: { blob1: '#2563eb', blob2: '#06b6d4', opacity1: 'opacity-40', opacity2: 'opacity-25' },
  fog: { blob1: '#94a3b8', blob2: '#64748b', opacity1: 'opacity-35', opacity2: 'opacity-20' },
  wind: { blob1: '#0ea5e9', blob2: '#5e6ad2', opacity1: 'opacity-40', opacity2: 'opacity-25' },
  storm: { blob1: '#5e6ad2', blob2: '#ef4444', opacity1: 'opacity-45', opacity2: 'opacity-25' },
};

export default function WeatherAtmosphereCanvas({ mode }: { mode: WeatherAnimMode }) {
  const theme = AURORA_THEMES[mode] ?? AURORA_THEMES.night;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className={`aurora-float-1 absolute -right-12 -top-12 h-64 w-64 rounded-full blur-[70px] transition-colors duration-700 ${theme.opacity1}`}
        style={{ backgroundColor: theme.blob1 }}
      />
      <div
        className={`aurora-float-2 absolute -bottom-16 right-20 h-56 w-56 rounded-full blur-[75px] transition-colors duration-700 ${theme.opacity2}`}
        style={{ backgroundColor: theme.blob2 }}
      />
    </div>
  );
}
