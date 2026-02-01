/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,html}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#dc2626',
          gray: '#374151',
          black: '#111827',
        },
      },
    },
  },
  darkMode: 'class',
  plugins: [],
};