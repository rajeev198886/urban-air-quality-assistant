import React, { useState } from 'react';

const PROFILES = ['General Users', 'Asthma Patients', 'Elderly', 'Children', 'Heart Patients'];

export default function AuthPage({ persona, setPersona, navigate }) {
  const [mode, setMode] = useState('login');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 brand-grad p-8 text-white flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold">AI + Environmental Health</span>
            <h2 className="text-2xl font-extrabold leading-tight">Personalized Clean-Air Intelligence</h2>
            <p className="text-xs text-white/85 leading-relaxed">Sync your respiratory profile, commute corridors, and city sensors in seconds.</p>
          </div>
          <svg viewBox="0 0 280 180" className="w-full h-auto">
            <circle cx="140" cy="88" r="68" fill="rgba(255,255,255,0.16)" />
            <path d="M140 140 C112 140 94 116 94 90 C122 90 140 108 140 140 Z" fill="#ffffff" fillOpacity="0.92" />
            <path d="M140 140 C168 140 186 116 186 90 C158 90 140 108 140 140 Z" fill="#a7f3d0" fillOpacity="0.95" />
            <line x1="140" y1="144" x2="140" y2="52" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <div className="text-xs text-white/85">Protected by end-to-end health privacy.</div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{mode === 'login' ? 'Welcome back' : 'Create your air profile'}</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Access real-time AQI alerts & AI guidance</p>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-1 flex gap-1">
              <button onClick={() => setMode('login')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${mode === 'login' ? 'brand-grad text-white' : 'text-slate-500'}`}>Login</button>
              <button onClick={() => setMode('signup')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${mode === 'signup' ? 'brand-grad text-white' : 'text-slate-500'}`}>Sign Up</button>
            </div>
          </div>

          <button onClick={() => navigate('dashboard')} className="w-full py-3 px-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white">
            Continue with Google
          </button>

          <form onSubmit={(e) => { e.preventDefault(); navigate('dashboard'); }} className="space-y-4">
            {mode === 'signup' && (
              <input type="text" defaultValue="Maya Lin" placeholder="Full Name" className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs" />
            )}
            <input type="email" defaultValue="maya.lin@urbanair.ai" placeholder="Email" className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs" />
            <input type="password" defaultValue="••••••••" placeholder="Password" className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs" />
            <div>
              <div className="text-xs font-semibold text-slate-500 mb-1.5">Health Sensitivity Profile</div>
              <div className="flex flex-wrap gap-1.5">
                {PROFILES.map((p) => (
                  <button type="button" key={p} onClick={() => setPersona(p)} className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${persona === p ? 'brand-grad text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <button type="submit" className="w-full py-3 rounded-2xl brand-grad text-white text-xs font-bold shadow-lg">
              {mode === 'login' ? 'Sign In to Dashboard' : 'Create Account & Launch'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
