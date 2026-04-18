
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        champagne: {
          DEFAULT: '#C9A96E',
          light: '#D4BA8A',
          dark: '#B8860B',
        },
        cream: {
          DEFAULT: '#FAF6F0',
          light: '#FDFBF7',
        },
        blush: {
          DEFAULT: '#F5E6E0',
          dark: '#EADDD7',
        },
        charcoal: {
          DEFAULT: '#2C2C2C',
          light: '#4A4A4A',
        },
        muted: '#6B6B6B',
        accent: {
          rose: '#B76E79',
          sage: '#A8B5A2',
        },
        success: '#7BA87B',
        error: '#C47070',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
        accent: ['"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [],
}
