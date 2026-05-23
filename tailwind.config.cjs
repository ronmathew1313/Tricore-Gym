/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['var(--font-heading)'],
      },
      letterSpacing: {
        tightest: '-0.02em',
      },
      fontSize: {
        'hero-sm': ['3.5rem', { lineHeight: '0.9' }],
        'hero-md': ['5rem', { lineHeight: '0.9' }],
        'hero-lg': ['6rem', { lineHeight: '0.9' }],
      },
    },
  },
  plugins: [],
};
