import React, { useState } from 'react';
import { Menu, Search, Mic, Bell, Sun, Moon } from 'lucide-react';
import { CITIES, getAqiMeta } from '../data/airQualityData';

export default function TopBar({ city, setCity, dark, toggleDark, onOpenSidebar, onOpenVoice }) {
  const [query, setQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const c = CITIES[city];
  const meta = getAqiMeta(c.aqi);

  const handleSearch = (val) => {
    setQuery(val);
    const match = Object.keys(CITIES).find((name) => name.toLowerCase().includes(val.trim().toLowerCase()));
    if (val.trim().length >= 2 && match) setCity(match);
  };

  return (
    <div className="glass-card rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex items-center gap-2 flex-1 min-w-[200px]">
        <button onClick={onOpenSidebar} className="lg:hidden w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200">
          <Menu size={17} />
        </button>
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search city (Tokyo, Delhi, SF...)"
            className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-cyan-500"
          />
        </div>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white outline-none"
        >
          {Object.keys(CITIES).map((name) => (
            <option key={name} value={name}>
              {name} ({CITIES[name].aqi})
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2 relative">
        <button onClick={onOpenVoice} className="px-3 py-2 rounded-xl brand-grad text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm">
          <Mic size={14} /> <span className="hidden sm:inline">Voice AI</span>
        </button>
        <button
          onClick={toggleDark}
          className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200"
          title="Toggle Dark Mode"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button
          onClick={() => setNotifOpen((v) => !v)}
          className="relative w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200"
        >
          <Bell size={16} />
          <span className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full ${c.aqi > 150 ? 'bg-red-500 animate-ping' : 'bg-cyan-500'}`} />
        </button>

        {notifOpen && (
          <div className="absolute right-0 top-12 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-3.5 z-40 shadow-2xl space-y-2.5 text-xs">
            <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
              <span>Live Alert Panel</span>
              <button onClick={() => setNotifOpen(false)} className="text-slate-400">Close</button>
            </div>
            <div className={`p-2.5 rounded-xl font-medium ${meta.badgeCls}`}>
              <strong>{city}:</strong> Current AQI is {c.aqi} ({meta.label}). {c.riskNote}
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <strong>AI Safe Route:</strong> Botanical Greenway saves 42% PM2.5 exposure today.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
