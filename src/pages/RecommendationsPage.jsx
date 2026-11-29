import React from 'react';
import { CITIES } from '../data/airQualityData';

const CATEGORIES = ['Children', 'Elderly', 'Asthma Patients', 'Heart Patients', 'General Users'];

export default function RecommendationsPage({ city, persona, setPersona, habits, toggleHabit, ecoScore, carbonSaved }) {
  const c = CITIES[city];
  const isHigh = c.aqi > 100;

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-3xl p-5 space-y-4">
        <div>
          <h2 className="text-lg font-bold">Smart Personalized Recommendations</h2>
          <p className="text-xs text-slate-500">Calibrated to {city} live AQI ({c.aqi})</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setPersona(cat)} className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${persona === cat ? 'brand-grad text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 space-y-1">
            <div className="text-xs font-bold text-cyan-600">Safety Tips</div>
            <p className="text-xs leading-relaxed">
              {isHigh ? `Limit outdoor exertion for ${persona}; use KN95/N95 masks and HEPA filtration.` : `Optimal air quality for ${persona} across city parks and greenways.`}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 space-y-1">
            <div className="text-xs font-bold text-emerald-600">Outdoor Activity</div>
            <p className="text-xs leading-relaxed">{isHigh ? 'Indoor exercise & filtered gym sessions' : `Recommended window: ${c.bestWindow}`}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 space-y-1">
            <div className={`text-xs font-bold ${isHigh ? 'text-red-500' : 'text-sky-600'}`}>Health Alert</div>
            <p className="text-xs leading-relaxed">{c.riskNote}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 glass-card rounded-3xl p-5 flex items-center gap-5">
          <div className="w-24 h-24 rounded-full brand-grad flex flex-col items-center justify-center text-white shadow-lg shrink-0">
            <span className="text-2xl font-extrabold tabular-nums">{ecoScore}</span>
            <span className="text-xs opacity-90">/ 100</span>
          </div>
          <div className="space-y-1 text-xs">
            <h3 className="text-base font-bold">Environmental Score</h3>
            <div>Monthly Carbon Saved: <strong className="tabular-nums">{carbonSaved} kg CO2</strong></div>
            <div className="text-emerald-600 font-semibold">Equivalent to {(carbonSaved / 12).toFixed(1)} trees planted</div>
          </div>
        </div>

        <div className="lg:col-span-7 glass-card rounded-3xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            { key: 'metro', label: 'Took Electric Metro / Transit', pts: '+18 kg CO2 saved' },
            { key: 'bike', label: 'Used Green Zone Bike Lane', pts: '+14 kg CO2 saved' },
            { key: 'hepa', label: 'Scheduled Smart Eco-HEPA', pts: '+8 kg CO2 saved' },
            { key: 'plant', label: 'Zero-Idle Commute Challenge', pts: '+11 kg CO2 saved' }
          ].map((h) => (
            <button
              key={h.key}
              onClick={() => toggleHabit(h.key)}
              className={`p-3.5 rounded-2xl text-left border flex items-center justify-between ${habits[h.key] ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-200 dark:border-slate-700'}`}
            >
              <div>
                <div className="text-xs font-bold">{h.label}</div>
                <div className="text-xs text-emerald-600 font-semibold">{h.pts}</div>
              </div>
              <span className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold ${habits[h.key] ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>
                {habits[h.key] ? '✓' : ''}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
