const colors = require('tailwindcss/colors');
const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Les gris du site sont ceux du béton : des gris à peine chauds, et une encre presque noire
      colors: {
        stone: {
          50: '#F6F5F2',
          100: '#E9E6E0',
          200: '#DAD7D0',
          300: '#C8C5BE',
          400: '#9D9A93',
          500: '#6F6C66',
          600: '#5E5B56',
          700: '#4A4843',
          800: '#33312E',
          900: '#1F1E1C',
          950: '#141312',
        },
      },
      fontFamily: {
        logo: ['var(--font-logo)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', ...defaultTheme.fontFamily.sans],
        serif: ['var(--font-serif)', ...defaultTheme.fontFamily.serif],
      },
    },
  },
  plugins: [],
}
