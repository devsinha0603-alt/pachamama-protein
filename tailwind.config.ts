import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Warm editorial palette
        canvas: { DEFAULT: '#F6F2EA', dark: '#0E0E0C' },
        ink: { DEFAULT: '#1A1815', dark: '#F2EEE5' },
        muted: { DEFAULT: '#6B6660', dark: '#9B9690' },
        rule: { DEFAULT: '#D9D2C4', dark: '#2A2723' },
        clay: { DEFAULT: '#B5503C', dark: '#D26B53' },
        sage: { DEFAULT: '#5A7A5C', dark: '#7BA07D' },
        gold: { DEFAULT: '#9A7E32', dark: '#C9A858' },
        paper: { DEFAULT: '#FBF8F1', dark: '#161513' },
      },
      letterSpacing: {
        tightest: '-0.045em',
        tightish: '-0.015em',
        wider2: '0.12em',
      },
      fontSize: {
        '7xl': ['5rem', { lineHeight: '0.95' }],
        '8xl': ['6.5rem', { lineHeight: '0.92' }],
      },
      maxWidth: { '8xl': '88rem' },
      animation: {
        'fade-up': 'fadeUp 700ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fadeIn 500ms ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
      },
    },
  },
  plugins: [],
};
export default config;
