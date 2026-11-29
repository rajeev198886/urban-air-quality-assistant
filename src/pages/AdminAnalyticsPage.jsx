import React from 'react';
import { CITIES, getAqiMeta } from '../data/airQualityData';
import { WeeklyBarChart, TrendLineChart } from '../components/Charts';

export default function AdminAnalyticsPage() {
  const cityNames = Object.keys(CITIES);
  const cityAqis = cityNames.map((n) => CITIES[n].aqi);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Active Urban Residents', val: '184,920', delta: '+14.2%' },
          { label: 'AI Health Queries (30d)', val: '612,480', delta: '+28.6%' },
          { label: 'Emergency Alerts Sent', val: '412,900', delta: '99.8% delivery' },
          { label: 'IoT Air Sensors Online', val: '1,482', delta: '99.4% uptime' }
        ].map((k) => (
          <div key={k.label} className="glass-card rounded-2xl p-4 space-y-1">
            <div className="text-xs text-slate-500">{k.label}</div>
            <div className="text-2xl font-extrabold tabular-nums">{k.val}</div>
            <div className="text-xs font-semibold text-emerald-600">{k.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 glass-card rounded-3xl p-5 space-y-2">
          <h3 className="text-sm font-bold">City AQI Comparison</h3>
          <WeeklyBarChart values={cityAqis} labels={['SF', 'LDN', 'TYO', 'NYC', 'DEL']} />
        </div>
        <div className="lg:col-span-6 glass-card rounded-3xl p-5 space-y-2">
          <h3 className="text-sm font-bold">Network Pollution Trend (6 Months)</h3>
          <TrendLineChart values={[112, 106, 98, 95, 89, 84]} labels={['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']} color="#0ea5e9" />
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5 overflow-x-auto">
        <h3 className="text-base font-bold mb-3">Monthly Environmental Reports</h3>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <th className="py-2 pr-4">City</th>
              <th className="py-2 pr-4">Avg AQI</th>
              <th className="py-2 pr-4">Active Users</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800">
            {cityNames.map((name) => {
              const aqi = CITIES[name].aqi;
              const meta = getAqiMeta(aqi);
              return (
                <tr key={name}>
                  <td className="py-2.5 pr-4 font-bold">{name}</td>
                  <td className="py-2.5 pr-4 tabular-nums font-semibold">{aqi}</td>
                  <td className="py-2.5 pr-4 text-slate-500">35,000+</td>
                  <td className="py-2.5"><span className={`px-2.5 py-0.5 rounded-full font-bold ${meta.badgeCls}`}>{meta.label}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
