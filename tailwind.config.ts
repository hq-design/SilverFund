import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    './tests/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B1F3B',
          50: '#EEF2F9',
          100: '#D9E1F1',
          200: '#B0C2E3',
          300: '#87A3D5',
          400: '#5E84C7',
          500: '#3655B8',
          600: '#264192',
          700: '#1C316E',
          800: '#13224A',
          900: '#0B1F3B',
        },
        slate: '#334155',
        silver: '#C0C7D1',
        accent: '#2563EB',
        success: '#059669',
        warning: '#D97706',
        danger: '#DC2626',
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F8FAFC',
          divider: '#E5E7EB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      fontVariantNumeric: {
        tabular: 'tabular-nums',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '14px',
      },
      boxShadow: {
        card: '0 12px 24px -16px rgba(11, 31, 59, 0.25)',
        dialog: '0 24px 48px -24px rgba(11, 31, 59, 0.35)',
      },
      spacing: {
        18: '4.5rem',
      },
    },
  },
  plugins: [
    plugin(({ addBase, theme }) => {
      addBase({
        ':root': {
          fontVariantNumeric: theme('fontVariantNumeric.tabular'),
        },
      });
    }),
  ],
};

export default config;
