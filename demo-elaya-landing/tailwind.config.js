/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#000000',
        coal: '#181818',
        soot: '#1F1F1F',
        ash: '#272727',
        slate2: '#313131',
        oliveink: '#131209',
        mist: '#9B9B9B',
      },
    },
  },
  plugins: [],
}
