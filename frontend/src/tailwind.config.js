/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      fontFamily: {
        headline: ['Space Grotesk', ...defaultTheme.fontFamily.sans],
        mono:     ['IBM Plex Mono', ...defaultTheme.fontFamily.mono],
        label:    ['Space Mono', ...defaultTheme.fontFamily.mono],
      },
      colors: {
        paper:   '#FDFBF7',
        'paper-dark': '#F0EDE8',
        'paper-mid':  '#E5E4E2',
        ink:     '#111111',
        'ink-60': 'rgba(17,17,17,0.6)',
        'ink-30': 'rgba(17,17,17,0.3)',
        'ink-10': 'rgba(17,17,17,0.07)',
        green:   '#00FF41',
      },
      borderRadius: {
        DEFAULT: '0px',
        none: '0px',
      },
      boxShadow: {
        'paper-sm': '2px 2px 0px 0px #111111',
        'paper-md': '4px 4px 0px 0px #111111',
        'paper-lg': '6px 6px 0px 0px #111111',
        'paper-xl': '8px 8px 0px 0px #111111',
      },
      animation: {
        'ticker': 'ticker-scroll 40s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
