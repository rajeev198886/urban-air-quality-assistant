import React, { useState } from 'react';
import { CITIES, getAqiMeta } from '../data/airQualityData';
import { TrendLineChart } from '../components/Charts';

export default function ForecastPage({ city }) {
  const [tab, setTab] = useState('24h');
  const c = CITIES[city];
  const meta = getAqiMeta(c.aqi);

  const chart =
    tab === '24h'
      ? { vals: c.forecast24, labels: ['Now', '+3h', '+6h', '+9h', '+12h', '+15h', '+18h', '+24h'], title: 'Next 24 Hours AI Prediction' }
      : tab === '3d'
      ? { vals: c.forecast3d.map((d) => d.aqi), labels: c.forecast3d.map((d) => d.label), title: 'Next 3 Days Trajectory' }
      : { vals: c.forecast7d, labels: ['Today', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'], title: 'Next 7 Days Outlook' };

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-3xl p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">AI AQI Forecast — {city}</h2>
          <p className="text-xs text-slate-500">Predictive atmospheric dispersion modeling</p>
        </div>
        <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-1 flex gap-1">
          {[
            { id: '24h', label: 'Next 24 Hours' },
            { id: '3d', label: 'Next 3 Days' },
            { id: '7d', label: 'Next 7 Days' }
          ].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${tab === t.id ? 'brand-grad text-white' : 'text-slate-500'}`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5 space-y-2">
        <div className="flex justify-between">
          <h3 className="text-sm font-bold">{chart.title}</h3>
          <span className="text-xs font-semibold text-cyan-600">AI Confidence: 92%</span>
        </div>
        <TrendLineChart values={chart.vals} labels={chart.labels} color={meta.color} height={195} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {c.forecast3d.map((d) => {
          const dm = getAqiMeta(d.aqi);
          return (
            <div key={d.label} className="glass-card rounded-3xl p-5 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-bold">{d.label}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${dm.badgeCls}`}>{d.trend}</span>
              </div>
              <div className="text-3xl font-extrabold tabular-nums">{d.aqi} <span className="text-xs font-semibold" style={{ color: dm.color }}>{dm.label}</span></div>
              <div className="text-xs text-slate-500">Range: {d.low}–{d.high} · Confidence: {d.confidence}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
