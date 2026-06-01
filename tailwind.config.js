/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ash-dark': '#080606', // Hitam kemerahan sangat gelap (jelaga)
        'ash-gray': '#1c1818', // Abu-abu arang
        'ember-orange': '#ea580c', // Oranye bara api
        'ember-red': '#dc2626', // Merah darah/api
        'ancient-gold': '#d97706', // Emas pudar
      },
      fontFamily: {
        // Font Serif sangat cocok untuk memberikan kesan fantasi/kerajaan kuno
        serif: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['Fira Code', 'monospace'],
      },
      boxShadow: {
        'fire': '0 0 30px rgba(234, 88, 12, 0.2)',
      }
    },
  },
  plugins: [],
}