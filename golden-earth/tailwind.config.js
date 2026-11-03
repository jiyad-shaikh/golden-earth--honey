/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#E8D2AD',
        gold: '#B98236',
        amber: '#A96825',
        champagne: '#D9B574',
        choc: '#382316',
        brown: '#493020',
        cream: '#F7F0E4',
        ivory: '#FFF9EF',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { label: '0.18em' },
    },
  },
  plugins: [],
};
