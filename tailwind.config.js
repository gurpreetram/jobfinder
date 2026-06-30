/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B0B16',
          900: '#13121F',
          800: '#1B1A2C',
          700: '#262540',
        },
        violet: {
          50: '#F4F2FF',
          100: '#E8E4FF',
          200: '#CFC6FF',
          300: '#AC9CFF',
          400: '#8B6FFF',
          500: '#6F4DF2',
          600: '#5A36D6',
          700: '#4628AD',
          800: '#341F82',
        },
        indigo: {
          500: '#4C5FE0',
          600: '#3C4CC4',
        },
        amber: {
          400: '#F5A623',
          500: '#E2901A',
        },
        mint: {
          400: '#3FD9A0',
          500: '#1FB87E',
        },
        rose: {
          400: '#F0617C',
          500: '#DB3A57',
        },
        paper: '#F8F7FB',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(19,18,31,0.04), 0 8px 24px -8px rgba(19,18,31,0.10)',
        popover: '0 12px 32px -8px rgba(19,18,31,0.28)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
