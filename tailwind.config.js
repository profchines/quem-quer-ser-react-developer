/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        glow: '0 0 32px rgba(34, 211, 238, 0.28)',
        gold: '0 0 28px rgba(251, 191, 36, 0.25)',
      },
      animation: {
        pop: 'pop 220ms ease-out',
        pulseGlow: 'pulseGlow 1.8s ease-in-out infinite',
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(0.98)' },
          '100%': { transform: 'scale(1)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 22px rgba(34, 211, 238, 0.18)' },
          '50%': { boxShadow: '0 0 44px rgba(34, 211, 238, 0.38)' },
        },
      },
    },
  },
  plugins: [],
};
