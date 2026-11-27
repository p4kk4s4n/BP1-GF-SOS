import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      colors: {
        sand: {
          bg: '#F5F2EC',
          card: '#FDFCF9',
          subtle: '#EAE4DA',
          border: '#DDD5C8',
          text: '#1F2933',
          muted: '#52606D',
        },
        dusk: {
          bg: '#12171C',
          card: '#1A222A',
          subtle: '#222C36',
          border: '#2E3A46',
          text: '#E6ECF0',
          muted: '#9AA8B5',
        },
        sage: {
          DEFAULT: '#476A5A',
          soft: '#DCE7E1',
          dark: '#6C9A84',
          darkSoft: '#22362D',
        },
        clay: {
          DEFAULT: '#B06E4F',
          soft: '#F2E5DE',
          dark: '#C98A6B',
          darkSoft: '#3B2922',
        },
        slatecalm: {
          DEFAULT: '#4E6B82',
          soft: '#E1E9EF',
          dark: '#7A9CB5',
          darkSoft: '#23313D',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
