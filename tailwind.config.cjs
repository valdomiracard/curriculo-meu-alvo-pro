/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
     extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        'roxo-claro': '#A78BFA',
        'roxo-escuro': '#6D28D9',
        'roxinho-suave': '#C4B5FD',
      },
    },
  },
  plugins: [],
}
