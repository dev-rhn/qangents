/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF5F2',
          100: '#FFF1EC',
          200: '#FFD6CA',
          300: '#FFAA93',
          400: '#FF7352',
          500: '#FF4500', // Primary Accent
          600: '#FF5722',
          700: '#D93400',
          800: '#B22800',
          900: '#8A1F00',
        },
        canvas: '#F8F9FA',
        card: '#FFFFFF',
        darkbar: '#18181B',
        darkcard: '#1F1F23',
        textPrimary: '#09090B',
        textSecondary: '#71717A',
        borderLight: '#E4E4E7',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Geist Mono', 'monospace'],
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        card: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)',
        popover: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
