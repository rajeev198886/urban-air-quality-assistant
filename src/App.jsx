import React, { useState } from 'react';
import { CITIES, getAqiMeta } from './data/airQualityData';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import VoiceModal from './components/VoiceModal';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import MapPage from './pages/MapPage';
import AiAssistantPage from './pages/AiAssistantPage';
import ForecastPage from './pages/ForecastPage';
import RecommendationsPage from './pages/RecommendationsPage';
import AdminAnalyticsPage from './pages/AdminAnalyticsPage';

export default function App() {
  const [screen, setScreen] = useState('landing');
  const [dark, setDark] = useState(false);
  const [city, setCity] = useState('San Francisco');
  const [persona, setPersona] = useState('Asthma Patients');
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [habits, setHabits] = useState({ metro: true, bike: true, hepa: false, plant: true });

  const toggleHabit = (key) => setHabits((prev) => ({ ...prev, [key]: !prev[key] }));
  const carbonSaved =
    12 + (habits.metro ? 18 : 0) + (habits.bike ? 14 : 0) + (habits.hepa ? 8 : 0) + (habits.plant ? 11 : 0);
  const ecoScore = Math.min(
    98,
    46 + (habits.metro ? 16 : 0) + (habits.bike ? 14 : 0) + (habits.hepa ? 10 : 0) + (habits.plant ? 12 : 0)
  );

  const c = CITIES[city];
  const meta = getAqiMeta(c.aqi);

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#f2f7fb] dark:bg-[#07111b] text-slate-900 dark:text-slate-100 transition-colors">
        {screen === 'landing' && (
          <LandingPage city={city} setCity={setCity} navigate={setScreen} onOpenVoice={() => setVoiceOpen(true)} />
        )}
        {screen === 'auth' && <AuthPage persona={persona} setPersona={setPersona} navigate={setScreen} />}

        {screen !== 'landing' && screen !== 'auth' && (
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 flex gap-5">
            <Sidebar
              screen={screen}
              navigate={setScreen}
              ecoScore={ecoScore}
              persona={persona}
              city={city}
              mobileOpen={mobileSidebar}
              onCloseMobile={() => setMobileSidebar(false)}
            />
            <main className="flex-1 min-w-0 space-y-4">
              <TopBar
                city={city}
                setCity={setCity}
                dark={dark}
                toggleDark={() => setDark((d) => !d)}
                onOpenSidebar={() => setMobileSidebar(true)}
                onOpenVoice={() => setVoiceOpen(true)}
              />

              {c.aqi >= 150 && (
                <div className="rounded-2xl p-4 bg-red-500/15 border border-red-500/35 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-medium">
                    <strong className="text-red-500 uppercase mr-1">Emergency Alert ({city}):</strong>
                    AQI {c.aqi} ({meta.label}). Wear N95 mask outdoors and run indoor HEPA purifier.
                  </div>
                  <button onClick={() => setScreen('assistant')} className="px-3 py-1.5 rounded-xl bg-red-500 text-white text-xs font-semibold">
                    Ask AI Doctor
                  </button>
                </div>
              )}

              {screen === 'dashboard' && (
                <DashboardPage city={city} persona={persona} ecoScore={ecoScore} carbonSaved={carbonSaved} navigate={setScreen} />
              )}
              {screen === 'map' && <MapPage city={city} />}
              {screen === 'assistant' && <AiAssistantPage city={city} persona={persona} onOpenVoice={() => setVoiceOpen(true)} />}
              {screen === 'forecast' && <ForecastPage city={city} />}
              {screen === 'recommendations' && (
                <RecommendationsPage
                  city={city}
                  persona={persona}
                  setPersona={setPersona}
                  habits={habits}
                  toggleHabit={toggleHabit}
                  ecoScore={ecoScore}
                  carbonSaved={carbonSaved}
                />
              )}
              {screen === 'admin' && <AdminAnalyticsPage />}
            </main>
          </div>
        )}

        <VoiceModal open={voiceOpen} onClose={() => setVoiceOpen(false)} city={city} persona={persona} />
      </div>
    </div>
  );
}
