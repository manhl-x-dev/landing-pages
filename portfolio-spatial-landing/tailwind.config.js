/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0B0E14',
        ink: '#111622',
        panel: '#0F141E',
        amber: {
          DEFAULT: '#F59E0B',
          soft: '#F2992E',
        },
      },
      fontFamily: {
        en: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        ar: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
