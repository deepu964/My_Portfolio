/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCF9',
          100: '#FAF7F0', // Main background
          200: '#F4EFE6', // Section alternating background
          300: '#EAE2D5',
          border: '#E6E0D4', // Subtle card borders
          card: '#FFFFFF',
        },
        olive: {
          50: '#F4F7EF',
          100: '#E4ECDA',
          200: '#C9D9B5',
          500: '#5C713B',
          600: '#4D6031', // Main brand olive
          700: '#3F4F27',
          800: '#323E1F',
          900: '#252F17',
          DEFAULT: '#4D6031',
        },
        terracotta: {
          50: '#FDF6F3',
          100: '#FCE9E2',
          200: '#F8CFC3',
          400: '#EA8C73',
          500: '#E07A5F', // Sunset orange / muted terracotta
          600: '#CB664B',
          700: '#A94E37',
          DEFAULT: '#E07A5F',
        },
        charcoal: {
          900: '#191C1A', // Dark charcoal text
          800: '#262A27',
          700: '#3A403C',
          600: '#525B54',
          500: '#6C756E', // Muted text
          400: '#8A948C',
          DEFAULT: '#191C1A',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(45, 52, 38, 0.05)',
        'card': '0 2px 12px rgba(35, 40, 30, 0.04)',
        'glow': '0 0 50px -10px rgba(224, 122, 95, 0.35)',
      }
    },
  },
  plugins: [],
}

