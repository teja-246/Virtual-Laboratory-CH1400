/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          dark:   '#0f172a',
          card:   '#1e293b',
          border: '#334155',
          amber:  '#f59e0b',
          hazard: '#eab308',
          danger: '#ef4444',
          safe:   '#10b981',
          cyan:   '#06b6d4',
          pipe:   '#475569'
        }
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
