/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#4F46E5',
        'primary-dark': '#4338CA',
        secondary: '#10B981',
        accent: '#F59E0B',
        surface: '#F9FAFB',
        'surface-dark': '#1F2937',
      },
    },
  },
  plugins: [],
};
