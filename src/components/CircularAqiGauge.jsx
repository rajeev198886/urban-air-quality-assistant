import React from 'react';
import { getAqiMeta } from '../data/airQualityData';

export default function CircularAqiGauge({ aqi, size = 156 }) {
  const meta = getAqiMeta(aqi);
  const pct = Math.min(aqi / 300, 1);
  const r = 62;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 150 150" className="w-full h-full -rotate-90">
        <circle cx="75" cy="75" r={r} fill="none" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="12" />
        <circle
          cx="75"
          cy="75"
          r={r}
          fill="none"
          stroke={meta.color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.7s ease, stroke 0.4s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">AQI</span>
        <span className="text-4xl font-extrabold tabular-nums text-slate-900 dark:text-white leading-none my-0.5">{aqi}</span>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${meta.badgeCls}`}>{meta.label}</span>
      </div>
    </div>
  );
}
