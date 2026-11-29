/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        aqi: {
          good: '#10b981',
          moderate: '#eab308',
          poor: '#f97316',
          hazardous: '#ef4444'
        }
      },
      boxShadow: {
        glass: '0 12px 34px -10px rgba(14, 165, 233, 0.14), 0 4px 14px rgba(15, 23, 42, 0.05)'
      }
    }
  },
  plugins: []
};
