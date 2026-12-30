/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#0b0a1a',
        panel: '#15132b',
        gold: { DEFAULT: '#eab308', light: '#facc15', dark: '#8f6e00' },
        mint: { DEFAULT: '#34d399', dark: '#10b981' },
        danger: '#ef4444',
        cyan: '#38bdf8',
        arcane: '#a855f7',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: { pixel: '4px 4px 0 #000', 'pixel-sm': '2px 2px 0 #000' },
    },
  },
  plugins: [],
};
