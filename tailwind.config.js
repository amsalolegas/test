/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: '#0F3D2E',
        },
        sage: {
          soft: '#A8C3A0',
        },
        warm: {
          white: '#FAF9F6',
        },
        mint: {
          electric: '#3DDC97',
        },
        charcoal: '#1C1C1C',
      },
      fontFamily: {
        heading: ['Assistant', 'Heebo', 'sans-serif'],
        body: ['Rubik', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
