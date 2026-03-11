/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          50: '#f5f5f6',
          100: '#e5e5e8',
          200: '#cdced3',
          300: '#abadb5',
          400: '#82848f',
          500: '#676974',
          600: '#585963',
          700: '#4b4c54',
          800: '#424349',
          900: '#3a3a40',
          950: '#0a0a0c',
        },
        vault: {
          gold: '#c4a661',
          'gold-light': '#d4bc7e',
          'gold-dark': '#a08540',
          cream: '#f5f0e8',
          ember: '#ff6b35',
        },
      },
      fontFamily: {
        display: ['"Inter"', 'system-ui', 'sans-serif'],
        swiss: ['"Helvetica Neue"', '"Inter"', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 6vw, 5.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '800' }],
        'display-lg': ['clamp(2rem, 4.5vw, 4rem)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', letterSpacing: '0.01em' }],
        'label-sm': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.12em', fontWeight: '500' }],
      },
      spacing: {
        'luxury': '8rem',
        'luxury-sm': '4rem',
        'luxury-xs': '2rem',
      },
      boxShadow: {
        'contact': '0 1px 2px rgba(0,0,0,0.4)',
        'ambient': '0 8px 32px rgba(0,0,0,0.2)',
        'atmospheric': '0 24px 64px rgba(0,0,0,0.1)',
        'elevation-1': '0 1px 2px rgba(0,0,0,0.4), 0 8px 32px rgba(0,0,0,0.2)',
        'elevation-2': '0 1px 2px rgba(0,0,0,0.4), 0 8px 32px rgba(0,0,0,0.2), 0 24px 64px rgba(0,0,0,0.1)',
        'elevation-3': '0 1px 3px rgba(0,0,0,0.5), 0 12px 40px rgba(0,0,0,0.25), 0 32px 80px rgba(0,0,0,0.15)',
        'glow-gold': '0 0 40px rgba(196,166,97,0.15), 0 0 80px rgba(196,166,97,0.08)',
        'glow-white': '0 0 30px rgba(255,255,255,0.05), 0 0 60px rgba(255,255,255,0.03)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
      backdropBlur: {
        'glass': '20px',
      },
    },
  },
  plugins: [],
}
