import React from 'react';
import { Leaf, Mic, Wind, Map, TrendingUp, ShieldCheck, Bell } from 'lucide-react';
import { CITIES, getAqiMeta } from '../data/airQualityData';

export default function LandingPage({ city, setCity, navigate, onOpenVoice }) {
  const c = CITIES[city];
  const meta = getAqiMeta(c.aqi);

  return (
    <div className="w-full">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl brand-grad text-white flex items-center justify-center shadow-lg">
            <Leaf size={20} />
          </div>
          <div>
            <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white">Urban Air</span>
            <span className="block text-xs text-slate-500 dark:text-slate-400">AI Quality Assistant</span>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={onOpenVoice} className="px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5">
            <Mic size={14} className="text-cyan-600" /> Voice Briefing
          </button>
          <button onClick={() => navigate('auth')} className="px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold">
            Sign In
          </button>
          <button onClick={() => navigate('dashboard')} className="px-4 py-2 rounded-xl brand-grad text-white text-xs font-semibold shadow-md">
            Explore Dashboard
          </button>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs font-semibold text-cyan-600 dark:text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live AI Environmental Telemetry · {Object.keys(CITIES).length} Smart Cities
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Breathe Smarter,<br />
            <span className="brand-text-grad">Live Healthier.</span>
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
            Real-time hyperlocal air quality intelligence, AI pollution spike predictions, clean-air commute routing, and personalized respiratory guidance.
          </p>
          <div className="flex flex-wrap gap-2">
            {Object.keys(CITIES).map((name) => (
              <button
                key={name}
                onClick={() => setCity(name)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
                  city === name ? 'brand-grad text-white shadow-md' : 'glass-card text-slate-900 dark:text-white'
                }`}
              >
                <span>{name}</span>
                <span className={`tabular-nums px-1.5 py-0.5 rounded-md ${city === name ? 'bg-white/20 text-white' : getAqiMeta(CITIES[name].aqi).badgeCls}`}>
                  {CITIES[name].aqi}
                </span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button onClick={() => navigate('dashboard')} className="px-6 py-3.5 rounded-2xl brand-grad text-white text-sm font-bold shadow-xl flex items-center gap-2">
              <Wind size={18} /> Check Air Quality
            </button>
            <button onClick={() => navigate('map')} className="px-6 py-3.5 rounded-2xl glass-card text-slate-900 dark:text-white text-sm font-bold flex items-center gap-2">
              <Map size={18} className="text-cyan-600" /> Explore Safe Routes
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 glass-card rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">LIVE TELEMETRY · {c.country}</div>
              <div className="text-xl font-bold text-slate-900 dark:text-white">{city}</div>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${meta.badgeCls}`}>{meta.badge}</span>
          </div>
          <div className="text-center py-4">
            <div className="text-5xl font-extrabold tabular-nums text-slate-900 dark:text-white">{c.aqi}</div>
            <div className="text-xs font-bold mt-1" style={{ color: meta.color }}>US AQI · {meta.label.toUpperCase()}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">PM2.5: {c.pm25} µg/m³ · Wind: {c.wind}</div>
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="bg-slate-100/80 dark:bg-slate-800/80 rounded-2xl p-3">
              <div className="text-xs text-slate-500">AI Risk</div>
              <div className="text-xs font-bold mt-0.5">{c.aiRisk}</div>
            </div>
            <div className="bg-slate-100/80 dark:bg-slate-800/80 rounded-2xl p-3">
              <div className="text-xs text-slate-500">Temp</div>
              <div className="text-xs font-bold mt-0.5 tabular-nums">{c.temp}</div>
            </div>
            <div className="bg-slate-100/80 dark:bg-slate-800/80 rounded-2xl p-3">
              <div className="text-xs text-slate-500">Humidity</div>
              <div className="text-xs font-bold mt-0.5 tabular-nums">{c.humidity}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { title: 'AI Pollution Risk Prediction', desc: 'Forecasts PM2.5 and NO2 spikes up to 7 days ahead.', icon: TrendingUp, go: 'forecast' },
          { title: 'Safe Route Finder', desc: 'Compares fastest commutes against cleanest green corridors.', icon: Map, go: 'map' },
          { title: 'Green Zone Recommender', desc: 'Finds nearby parks safe for children and outdoor sports.', icon: Leaf, go: 'map' },
          { title: 'Voice-Based AQI Assistant', desc: 'Hands-free briefings tailored to respiratory needs.', icon: Mic, go: 'assistant' },
          { title: 'Emergency Pollution Alerts', desc: 'Instant threshold alerts with N95 mask directives.', icon: Bell, go: 'dashboard' },
          { title: 'Carbon Footprint Tracker', desc: 'Measures CO2 saved with a Personal Eco Score.', icon: ShieldCheck, go: 'recommendations' }
        ].map(({ title, desc, icon: Icon, go }) => (
          <button key={title} onClick={() => navigate(go)} className="glass-card rounded-3xl p-5 text-left space-y-2.5 hover:scale-[1.01] transition">
            <div className="w-10 h-10 rounded-2xl brand-grad text-white flex items-center justify-center"><Icon size={18} /></div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">{desc}</p>
          </button>
        ))}
      </section>
    </div>
  );
}
