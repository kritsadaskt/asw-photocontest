import headlessui from '@headlessui/tailwindcss'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    fontFamily: {
      db: ['DB Heavent', 'sans-serif'],
      gotham: ['Gotham Bold', 'sans-serif'],
    },
    extend: {
      colors: { primary: '#f76200' },
    },
  },
  plugins: [headlessui],
}
