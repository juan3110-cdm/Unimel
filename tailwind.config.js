/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FFFFFF',
        surface: '#F8FAFB',
        ink: '#1A1A2E',
        muted: '#5A6A7A',
        line: '#E0EAEF',
        teal: {
          DEFAULT: '#0D6E6E',
          soft: '#F0FAFA',
          deep: '#0a5757',
        },
        cyan: { DEFAULT: '#2AB7CA' },
        leaf: { DEFAULT: '#4CAF88' },
        /* shadcn-style tokens for CategoryList */
        primary: { DEFAULT: '#0D6E6E', foreground: '#FFFFFF' },
        background: '#FFFFFF',
        foreground: '#1A1A2E',
        card: { DEFAULT: '#FFFFFF', foreground: '#1A1A2E' },
        border: '#E0EAEF',
        'muted-foreground': '#5A6A7A',
      },
      fontFamily: {
        serif: ['"Raleway"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.18em',
      },
    },
  },
  plugins: [],
}
