/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        wash: '#F7F7F5',
        ink: '#111111',
        smoke: '#777777',
        line: '#E5E5E5',
        charcoal: '#1A1A1A',
        cream: '#F3EFE8',
        burgundy: '#7A1F2B',
        'burgundy-light': '#A8434F',
      },
      fontFamily: {
        serif: ['"Bodoni Moda"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        wide2: '0.2em',
        wide3: '0.3em',
      },
    },
  },
  plugins: [],
};
