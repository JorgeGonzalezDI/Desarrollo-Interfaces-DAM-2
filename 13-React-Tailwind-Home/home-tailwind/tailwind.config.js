/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Modo oscuro solo por clase, para no chocar con las paletas de Ionic
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
};
