/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#1A5C38',
        'mid-green': '#2E7D52',
        'light-green': '#E8F5EE',
        'cream': '#FAFAF7',
        'amber': '#E8A020',
        'dark': '#1A1A1A',
        'gray': '#888888',
      },
      fontFamily: {
        'display': ['DM Serif Display', 'serif'],
        'body': ['Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        'card': '12px',
      },
      fontSize: {
        'display-lg': ['72px', { lineHeight: '1.2' }],
        'display-md': ['48px', { lineHeight: '1.2' }],
        'h2': ['40px', { lineHeight: '1.2' }],
        'h3': ['28px', { lineHeight: '1.3' }],
        'body': ['17px', { lineHeight: '1.6' }],
        'body-sm': ['15px', { lineHeight: '1.6' }],
        'label': ['13px', { lineHeight: '1.5', letterSpacing: '0.08em' }],
        'label-sm': ['11px', { lineHeight: '1.5', letterSpacing: '0.08em' }],
      },
      spacing: {
        'safe-top': 'max(1rem, env(safe-area-inset-top))',
        'safe-bottom': 'max(1rem, env(safe-area-inset-bottom))',
      }
    },
  },
  plugins: [],
}
