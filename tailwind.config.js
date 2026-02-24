/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2E8B57', // Sea Green
          dark: '#236b42',
          light: '#4cb378',
        },
        secondary: {
          DEFAULT: '#333333', // Dark Gray
          light: '#4d4d4d',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
