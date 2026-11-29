import React from 'react';
import { LayoutDashboard, Map, Sparkles, TrendingUp, ShieldCheck, Users, Leaf, Home, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'map', label: 'Interactive Map', icon: Map },
  { id: 'assistant', label: 'AI Health Assistant', icon: Sparkles },
  { id: 'forecast', label: 'AQI Forecast', icon: TrendingUp },
  { id: 'recommendations', label: 'Smart Advice & Eco', icon: ShieldCheck },
  { id: 'admin', label: 'Admin Analytics', icon: Users }
];

export default function Sidebar({ screen, navigate, ecoScore, persona, city, mobileOpen, onCloseMobile }) {
  const content = (
    <div className="flex flex-col justify-between h-full space-y-5">
      <div className="space-y-5">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl brand-grad text-white flex items-center justify-center shadow">
              <Leaf size={18} />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Urban Air</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">AI Assistant v2.4</div>
            </div>
          </div>
          {mobileOpen && (
            <button onClick={onCloseMobile} className="lg:hidden p-1.5 rounded-lg text-slate-500">
              <X size={16} />
            </button>
          )}
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => {
                navigate(id);
                if (onCloseMobile) onCloseMobile();
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-xs font-semibold transition ${
                screen === id
                  ? 'brand-grad text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-sky-500/10'
              }`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="bg-slate-100/80 dark:bg-slate-800/70 rounded-2xl p-3 space-y-2 border border-slate-200/70 dark:border-slate-700">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Env. Score</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{ecoScore}/100</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-300/60 dark:bg-slate-700 overflow-hidden">
            <div className="h-full brand-grad rounded-full" style={{ width: `${ecoScore}%` }} />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Profile: <strong className="text-slate-900 dark:text-white">{persona}</strong>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2.5 px-1">
        <div className="w-9 h-9 rounded-full brand-grad text-white flex items-center justify-center text-xs font-bold shrink-0">ML</div>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">Maya Lin</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{city}</div>
        </div>
        <button onClick={() => navigate('landing')} className="text-slate-400 hover:text-slate-800 dark:hover:text-white" title="Landing Page">
          <Home size={15} />
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-60 shrink-0 glass-card rounded-3xl p-4 h-fit sticky top-6">{content}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex lg:hidden">
          <div className="w-64 bg-white dark:bg-slate-900 h-full p-5 shadow-2xl">{content}</div>
          <div className="flex-1" onClick={onCloseMobile} />
        </div>
      )}
    </>
  );
}
