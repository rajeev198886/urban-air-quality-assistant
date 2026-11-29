import React, { useState } from 'react';
import { Sparkles, Mic, Send } from 'lucide-react';
import { CITIES, getAqiMeta } from '../data/airQualityData';

export default function AiAssistantPage({ city, persona, onOpenVoice }) {
  const c = CITIES[city];
  const meta = getAqiMeta(c.aqi);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Hello Maya! Synced live sensors for ${city} (AQI ${c.aqi} — ${meta.label}) and your ${persona} profile.`
    }
  ]);

  const ask = (q) => {
    const lower = q.toLowerCase();
    const reply = lower.includes('mask')
      ? c.aqi > 150
        ? `Wear a certified N95/KN95 mask outdoors in ${city} (AQI ${c.aqi}, PM2.5 ${c.pm25} µg/m³).`
        : `A mask is optional in ${city} today (AQI ${c.aqi} — ${meta.label}).`
      : lower.includes('child')
      ? c.aqi > 100
        ? `Keep children indoors today in ${city} (AQI ${c.aqi}). Switch active play indoors.`
        : `Yes, it is safe for children to play outdoors in ${city} (AQI ${c.aqi}).`
      : c.aqi > 150
      ? `Outdoor activity is unsafe in ${city} (AQI ${c.aqi}). Stay indoors with HEPA filtration.`
      : `Yes, it is safe to go outside in ${city} today (AQI ${c.aqi} — ${meta.label})! Best window: ${c.bestWindow}.`;

    setMessages((prev) => [...prev, { role: 'user', text: q }, { role: 'assistant', text: reply }]);
  };

  return (
    <div className="glass-card rounded-3xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl brand-grad text-white flex items-center justify-center"><Sparkles size={18} /></div>
          <div>
            <h2 className="text-base font-bold">Urban Air AI Health Assistant</h2>
            <p className="text-xs text-slate-500">{city} (AQI {c.aqi}) · {persona}</p>
          </div>
        </div>
        <button onClick={onOpenVoice} className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center gap-1.5">
          <Mic size={14} className="text-cyan-600" /> Voice Mode
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {['Is it safe to go outside today?', 'Should I wear a mask?', 'Can children play outdoors today?'].map((q) => (
          <button key={q} onClick={() => ask(q)} className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            {q}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-2xl rounded-2xl p-4 text-xs sm:text-sm ${m.role === 'user' ? 'brand-grad text-white' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          ask(input.trim());
          setInput('');
        }}
        className="flex gap-2 pt-2 border-t border-slate-200 dark:border-slate-800"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about mask grade, kids outdoor play, or exercise safety..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs outline-none"
        />
        <button type="submit" className="px-4 py-2.5 rounded-xl brand-grad text-white text-xs font-bold flex items-center gap-1.5">
          <Send size={14} /> Send
        </button>
      </form>
    </div>
  );
}
