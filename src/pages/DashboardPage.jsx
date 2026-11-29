import React from 'react';
import { Thermometer, Droplets, Wind } from 'lucide-react';
import { CITIES, getAqiMeta } from '../data/airQualityData';
import CircularAqiGauge from '../components/CircularAqiGauge';
import { TrendLineChart, WeeklyBarChart } from '../components/Charts';

export default function DashboardPage({ city, persona, ecoScore, carbonSaved, navigate }) {
  const c = CITIES[city];
  const meta = getAqiMeta(c.aqi);
  const pollutants = [
    { name: 'PM2.5', val: c.pm25, unit: 'µg/m³', limit: 35, desc: 'Fine particulates' },
    { name: 'PM10', val: c.pm10, unit: 'µg/m³', limit: 150, desc: 'Coarse dust' },
    { name: 'CO', val: c.co, unit: 'ppm', limit: 4, desc: 'Carbon monoxide' },
    { name: 'NO2', val: c.no2, unit: 'ppb', limit: 100, desc: 'Traffic nitrogen' },
    { name: 'SO2', val: c.so2, unit: 'ppb', limit: 75, desc: 'Sulfur dioxide' },
    { name: 'O3', val: c.o3, unit: 'ppb', limit: 70, desc: 'Ground ozone' }
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-5 glass-card rounded-3xl p-5 flex flex-col sm:flex-row items-center gap-5">
          <CircularAqiGauge aqi={c.aqi} />
          <div className="space-y-3 flex-1">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase">{c.country} · Live Station</div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{city}</h1>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{c.riskNote}</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-2 text-center">
                <div className="flex items-center justify-center gap-1 text-xs text-slate-500"><Thermometer size={12} /> Temp</div>
                <div className="text-xs font-bold mt-0.5">{c.temp}</div>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-2 text-center">
                <div className="flex items-center justify-center gap-1 text-xs text-slate-500"><Droplets size={12} /> Humid</div>
                <div className="text-xs font-bold mt-0.5">{c.humidity}</div>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-2 text-center">
                <div className="flex items-center justify-center gap-1 text-xs text-slate-500"><Wind size={12} /> Wind</div>
                <div className="text-xs font-bold mt-0.5">{c.wind}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass-card rounded-3xl p-5 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-600 uppercase">AI Pollution Risk</span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${meta.badgeCls}`}>{c.aiRisk}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">Best outdoor window: <strong>{c.bestWindow}</strong> ({persona}).</p>
            <div className="flex gap-2">
              <button onClick={() => navigate('assistant')} className="px-3 py-1.5 rounded-xl brand-grad text-white text-xs font-semibold">Ask AI</button>
              <button onClick={() => navigate('map')} className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">Safe Route</button>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-5 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-600 uppercase">Eco & Carbon Score</span>
              <span className="text-lg font-extrabold text-emerald-600 tabular-nums">{ecoScore}/100</span>
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300">Monthly CO2 avoided: <strong className="tabular-nums">{carbonSaved} kg</strong></div>
            <button onClick={() => navigate('recommendations')} className="text-left text-xs font-semibold text-cyan-600 hover:underline">Sustainability Dashboard →</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {pollutants.map((p) => {
          const pct = Math.min(Math.round((p.val / p.limit) * 100), 100);
          return (
            <div key={p.name} className="glass-card rounded-2xl p-4 space-y-2">
              <div className="flex justify-between text-xs"><strong className="text-slate-900 dark:text-white">{p.name}</strong><span className="text-slate-500">{pct}%</span></div>
              <div className="text-xl font-extrabold tabular-nums">{p.val} <span className="text-xs font-normal text-slate-500">{p.unit}</span></div>
              <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div className="h-full brand-grad rounded-full" style={{ width: `${pct}%` }} />
              </div>
              <div className="text-xs text-slate-500">{p.desc}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 glass-card rounded-3xl p-5 space-y-2">
          <h3 className="text-sm font-bold">AQI Trends (Hourly)</h3>
          <TrendLineChart values={c.hourly} labels={['00h', '', '04h', '', '08h', '', '12h', '', '16h', '', '20h', 'Now']} color={meta.color} />
        </div>
        <div className="lg:col-span-6 glass-card rounded-3xl p-5 space-y-2">
          <h3 className="text-sm font-bold">Weekly Air Quality Graph</h3>
          <WeeklyBarChart values={c.weekly} labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} />
        </div>
      </div>
    </div>
  );
}
