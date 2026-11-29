import React, { useState } from 'react';
import { Mic, X } from 'lucide-react';
import { CITIES, getAqiMeta } from '../data/airQualityData';

export default function VoiceModal({ open, onClose, city, persona }) {
  const [prompt, setPrompt] = useState('Is it safe to go outside today?');
  if (!open) return null;
  const c = CITIES[city];
  const meta = getAqiMeta(c.aqi);

  const reply =
    prompt.includes('mask')
      ? c.aqi > 150
        ? `Wear an N95/KN95 mask outdoors in ${city} (AQI ${c.aqi}, PM2.5 ${c.pm25} µg/m³).`
        : `A mask is optional in ${city} today (AQI ${c.aqi} — ${meta.label}).`
      : prompt.includes('green')
      ? `Botanical Greenway has the lowest micro-AQI today (${Math.max(15, c.aqi - 12)}).`
      : c.aqi > 150
      ? `Outdoor exertion is unsafe right now in ${city} (AQI ${c.aqi}). Stay indoors with HEPA filtration.`
      : `Yes, it is safe to go outside in ${city} today (AQI ${c.aqi} — ${meta.label}) for ${persona}.`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl max-w-md w-full p-6 text-center space-y-5 relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
          <X size={16} />
        </button>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-semibold">
          AI Voice Briefing Active
        </div>
        <div className="mx-auto w-20 h-20 rounded-full brand-grad flex items-center justify-center text-white shadow-xl">
          <Mic size={30} />
        </div>
        <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl p-4 text-left text-xs space-y-1.5">
          <div className="text-slate-500 dark:text-slate-400 font-semibold">Heard: "{prompt}"</div>
          <div className="text-slate-900 dark:text-white font-medium leading-relaxed">{reply}</div>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {['Is it safe to go outside today?', 'Should I wear a mask?', 'Find nearest green zone'].map((q) => (
            <button key={q} onClick={() => setPrompt(q)} className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200">
              {q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
