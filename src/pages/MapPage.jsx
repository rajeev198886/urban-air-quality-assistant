import React, { useState } from 'react';
import { Navigation, Leaf } from 'lucide-react';
import { CITIES, MAP_STATIONS, getAqiMeta } from '../data/airQualityData';

export default function MapPage({ city }) {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState('s1');
  const [routeMode, setRouteMode] = useState('clean');
  const c = CITIES[city];

  const stations = MAP_STATIONS
    .map((s) => ({ ...s, aqi: Math.max(15, c.aqi + s.offset) }))
    .filter((s) => filter === 'all' || s.type === filter);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8 glass-card rounded-3xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold">{city} AQI Heatmap & Safe Routes</h2>
            <p className="text-xs text-slate-500">Click any station node to inspect micro-AQI</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['all', 'hotspot', 'green', 'safe'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize ${filter === f ? 'brand-grad text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
                {f === 'all' ? 'All Zones' : f}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 640 340" className="w-full h-auto rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <path d="M115 94 Q210 215 224 245 T332 259" fill="none" stroke="#10b981" strokeWidth={routeMode === 'clean' ? 5 : 2} strokeDasharray={routeMode === 'clean' ? '' : '6 6'} />
          <path d="M115 94 L332 151 L332 259" fill="none" stroke="#f97316" strokeWidth={routeMode === 'fast' ? 5 : 2} strokeDasharray={routeMode === 'fast' ? '' : '6 6'} />
          {stations.map((s) => {
            const cx = (s.x / 100) * 640;
            const cy = (s.y / 100) * 340;
            const meta = getAqiMeta(s.aqi);
            return (
              <g key={s.id} className="cursor-pointer" onClick={() => setSelected(s.id)}>
                {selected === s.id && <circle cx={cx} cy={cy} r="24" fill={meta.color} fillOpacity="0.28" />}
                <circle cx={cx} cy={cy} r="16" fill={meta.color} stroke="#fff" strokeWidth="2.5" />
                <text x={cx} y={cy + 4} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">{s.aqi}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lg:col-span-4 space-y-4">
        <div className="glass-card rounded-3xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold flex items-center gap-1.5"><Navigation size={15} className="text-cyan-600" /> AI Safe Route Finder</h3>
            <span className="text-xs font-bold text-emerald-600">-42% PM2.5</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setRouteMode('clean')} className={`p-3 rounded-2xl text-left border ${routeMode === 'clean' ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-200 dark:border-slate-700'}`}>
              <div className="text-xs font-bold text-emerald-600">AI Cleanest Route</div>
              <div className="text-xs font-semibold mt-0.5">18 min · AQI {Math.max(18, c.aqi - 10)}</div>
            </button>
            <button onClick={() => setRouteMode('fast')} className={`p-3 rounded-2xl text-left border ${routeMode === 'fast' ? 'border-orange-500 bg-orange-500/10' : 'border-slate-200 dark:border-slate-700'}`}>
              <div className="text-xs font-bold text-orange-500">Fastest Highway</div>
              <div className="text-xs font-semibold mt-0.5">14 min · AQI {c.aqi + 36}</div>
            </button>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-5 space-y-2.5">
          <h3 className="text-sm font-bold flex items-center gap-1.5"><Leaf size={15} className="text-emerald-500" /> Green Zone Recommender</h3>
          {MAP_STATIONS.filter((s) => s.type !== 'hotspot').map((g) => {
            const val = Math.max(15, c.aqi + g.offset);
            const gm = getAqiMeta(val);
            return (
              <div key={g.id} className="p-3 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold">{g.name}</div>
                  <div className="text-xs text-slate-500">{g.desc}</div>
                </div>
                <span className={`px-2.5 py-1 rounded-xl text-xs font-bold ${gm.badgeCls}`}>{val}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
