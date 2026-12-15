/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#141414',
        surface: '#1E1E1E',
        ink: '#FFFFFF',
        'ink-secondary': '#CCCCCC',
        'ink-muted': '#949494',
        accent: '#3B82F6',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
