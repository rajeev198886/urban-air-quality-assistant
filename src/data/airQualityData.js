export const CITIES = {
  'San Francisco': {
    country: 'USA', aqi: 34, temp: '19°C', humidity: '62%', wind: '18 km/h',
    pm25: 8.4, pm10: 16.2, co: 0.3, no2: 14, so2: 4, o3: 32,
    aiRisk: '14% Low', riskNote: 'Coastal breeze keeps particulates dispersed through 10 PM.',
    bestWindow: 'All Day (06:00 – 21:00)',
    hourly: [38, 36, 35, 32, 30, 31, 34, 37, 39, 36, 33, 34],
    weekly: [42, 39, 35, 48, 36, 31, 34],
    forecast24: [34, 36, 39, 44, 41, 35, 30, 28],
    forecast3d: [
      { label: 'Tomorrow', aqi: 38, trend: 'Stable', low: 29, high: 46, confidence: 95 },
      { label: 'Day 2', aqi: 44, trend: 'Slight Rise', low: 35, high: 52, confidence: 91 },
      { label: 'Day 3', aqi: 31, trend: 'Improving', low: 24, high: 39, confidence: 88 }
    ],
    forecast7d: [34, 38, 44, 31, 29, 36, 33]
  },
  London: {
    country: 'UK', aqi: 72, temp: '13°C', humidity: '74%', wind: '11 km/h',
    pm25: 21.6, pm10: 34.0, co: 0.6, no2: 38, so2: 9, o3: 46,
    aiRisk: '46% Moderate', riskNote: 'Evening commuter NO2 accumulation expected near Ring Road.',
    bestWindow: '10:30 – 15:30',
    hourly: [62, 65, 70, 78, 82, 75, 69, 66, 71, 74, 73, 72],
    weekly: [68, 74, 81, 69, 64, 70, 72],
    forecast24: [72, 76, 84, 88, 79, 71, 64, 60],
    forecast3d: [
      { label: 'Tomorrow', aqi: 78, trend: 'Rising', low: 64, high: 91, confidence: 93 },
      { label: 'Day 2', aqi: 63, trend: 'Improving', low: 52, high: 74, confidence: 89 },
      { label: 'Day 3', aqi: 54, trend: 'Improving', low: 45, high: 65, confidence: 86 }
    ],
    forecast7d: [72, 78, 63, 54, 58, 66, 61]
  },
  Tokyo: {
    country: 'Japan', aqi: 46, temp: '17°C', humidity: '55%', wind: '15 km/h',
    pm25: 11.2, pm10: 21.8, co: 0.4, no2: 22, so2: 6, o3: 39,
    aiRisk: '22% Low', riskNote: 'Clear atmospheric visibility; slight ozone uptick mid-afternoon.',
    bestWindow: '06:00 – 12:30 & 17:30+',
    hourly: [41, 40, 42, 46, 51, 53, 49, 47, 45, 44, 46, 46],
    weekly: [49, 52, 47, 43, 41, 45, 46],
    forecast24: [46, 48, 53, 55, 49, 44, 41, 39],
    forecast3d: [
      { label: 'Tomorrow', aqi: 49, trend: 'Stable', low: 39, high: 57, confidence: 94 },
      { label: 'Day 2', aqi: 42, trend: 'Improving', low: 34, high: 50, confidence: 90 },
      { label: 'Day 3', aqi: 45, trend: 'Stable', low: 36, high: 53, confidence: 87 }
    ],
    forecast7d: [46, 49, 42, 45, 51, 44, 40]
  },
  'New York': {
    country: 'USA', aqi: 124, temp: '15°C', humidity: '49%', wind: '7 km/h',
    pm25: 44.8, pm10: 68.5, co: 1.1, no2: 52, so2: 14, o3: 68,
    aiRisk: '71% Elevated', riskNote: 'Low wind inversion trapping highway PM2.5 across Midtown.',
    bestWindow: '06:00 – 08:00 (Indoor preferred)',
    hourly: [98, 104, 112, 119, 128, 134, 130, 126, 122, 125, 124, 124],
    weekly: [88, 95, 112, 129, 118, 121, 124],
    forecast24: [124, 131, 138, 129, 115, 102, 92, 86],
    forecast3d: [
      { label: 'Tomorrow', aqi: 112, trend: 'Improving', low: 92, high: 128, confidence: 92 },
      { label: 'Day 2', aqi: 84, trend: 'Improving', low: 68, high: 96, confidence: 88 },
      { label: 'Day 3', aqi: 66, trend: 'Clean Front', low: 52, high: 78, confidence: 85 }
    ],
    forecast7d: [124, 112, 84, 66, 58, 62, 55]
  },
  'New Delhi': {
    country: 'India', aqi: 228, temp: '24°C', humidity: '41%', wind: '4 km/h',
    pm25: 138.0, pm10: 214.0, co: 2.3, no2: 78, so2: 26, o3: 74,
    aiRisk: '93% Critical', riskNote: 'Severe stagnant boundary layer; wear N95 outdoors and enable HEPA.',
    bestWindow: '14:00 – 16:00 (Mask required)',
    hourly: [245, 252, 240, 224, 210, 205, 212, 220, 232, 238, 230, 228],
    weekly: [195, 212, 238, 249, 234, 221, 228],
    forecast24: [228, 236, 244, 219, 198, 212, 231, 240],
    forecast3d: [
      { label: 'Tomorrow', aqi: 214, trend: 'Slight Dip', low: 185, high: 242, confidence: 94 },
      { label: 'Day 2', aqi: 188, trend: 'Improving', low: 160, high: 210, confidence: 89 },
      { label: 'Day 3', aqi: 162, trend: 'Wind Shift', low: 140, high: 184, confidence: 84 }
    ],
    forecast7d: [228, 214, 188, 162, 155, 174, 168]
  }
};

export const MAP_STATIONS = [
  { id: 's1', name: 'Bayfront Eco Park', type: 'green', x: 18, y: 26, offset: -14, desc: 'Dense canopy · Low PM2.5 · Running Track' },
  { id: 's2', name: 'Central Expressway', type: 'hotspot', x: 52, y: 42, offset: 38, desc: 'Heavy traffic corridor · High NO2' },
  { id: 's3', name: 'Botanical Greenway', type: 'green', x: 76, y: 24, offset: -12, desc: 'Safe Kids Zone · Filtered Lake Breeze' },
  { id: 's4', name: 'Industrial Wharf', type: 'hotspot', x: 79, y: 74, offset: 46, desc: 'Freight depot · Elevated PM10' },
  { id: 's5', name: 'University Commons', type: 'safe', x: 35, y: 68, offset: -6, desc: 'Pedestrian campus · Clean transit link' },
  { id: 's6', name: 'Civic Tech Plaza', type: 'safe', x: 52, y: 72, offset: 4, desc: 'EV-only zone · Moderate foot traffic' }
];

export function getAqiMeta(aqi) {
  if (aqi <= 50) return { label: 'Good', color: '#10b981', badgeCls: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400', badge: 'Safe Air' };
  if (aqi <= 100) return { label: 'Moderate', color: '#eab308', badgeCls: 'bg-amber-500/15 text-amber-600 dark:text-amber-400', badge: 'Sensitive Caution' };
  if (aqi <= 200) return { label: 'Poor', color: '#f97316', badgeCls: 'bg-orange-500/15 text-orange-500', badge: 'Unhealthy' };
  return { label: 'Hazardous', color: '#ef4444', badgeCls: 'bg-red-500/15 text-red-500', badge: 'Emergency Alert' };
}
