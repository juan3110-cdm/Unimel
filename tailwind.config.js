/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1B2B5E',
          dark:    '#152248',
          light:   '#253678',
          50:      '#EEF1FA',
        },
        sky: {
          DEFAULT: '#4A9FD5',
          light:   '#6DC8E8',
          soft:    '#EBF6FD',
        },
        ink:     '#0D1B3E',
        muted:   '#5A6A7A',
        line:    '#E0E8F0',
        surface: '#F5F8FC',
      },
      fontFamily: {
        sans:    ['"Inter"',   'system-ui', 'sans-serif'],
        display: ['"Raleway"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
