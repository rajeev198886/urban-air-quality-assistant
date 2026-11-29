import React from 'react';
import { getAqiMeta } from '../data/airQualityData';

export function TrendLineChart({ values, labels, color = '#06b6d4', height = 175 }) {
  const w = 480;
  const h = height;
  const padX = 28;
  const padY = 22;
  const max = Math.max(...values, 60) * 1.15;
  const min = Math.max(0, Math.min(...values) * 0.75);
  const pts = values.map((v, i) => ({
    x: padX + (i / Math.max(values.length - 1, 1)) * (w - padX * 2),
    y: h - padY - ((v - min) / Math.max(max - min, 1)) * (h - padY * 2),
    v,
    label: labels[i] || ''
  }));
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${h - padY} L ${pts[0].x.toFixed(1)} ${h - padY} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
      <defs>
        <linearGradient id="trendAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((t) => (
        <line
          key={t}
          x1={padX}
          y1={padY + t * (h - padY * 2)}
          x2={w - padX}
          y2={padY + t * (h - padY * 2)}
          className="stroke-slate-300/60 dark:stroke-slate-700"
          strokeDasharray="4 4"
        />
      ))}
      <path d={areaPath} fill="url(#trendAreaGrad)" />
      <path d={linePath} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4.5" fill="#ffffff" stroke={color} strokeWidth="2.5" />
          <text x={p.x} y={h - 4} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="12">
            {p.label}
          </text>
          <title>{`${p.label}: AQI ${p.v}`}</title>
        </g>
      ))}
    </svg>
  );
}

export function WeeklyBarChart({ values, labels, height = 175 }) {
  const w = 440;
  const h = height;
  const padX = 20;
  const padY = 24;
  const max = Math.max(...values, 100) * 1.15;
  const slot = (w - padX * 2) / values.length;
  const barW = Math.min(34, slot * 0.56);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
      {values.map((v, i) => {
        const meta = getAqiMeta(v);
        const bh = Math.max(8, (v / max) * (h - padY * 2));
        const x = padX + i * slot + (slot - barW) / 2;
        const y = h - padY - bh;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={bh} rx="7" fill={meta.color} opacity="0.88">
              <title>{`${labels[i]}: AQI ${v} (${meta.label})`}</title>
            </rect>
            <text x={x + barW / 2} y={y - 5} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="12" fontWeight="600">
              {v}
            </text>
            <text x={x + barW / 2} y={h - 4} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="12">
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
