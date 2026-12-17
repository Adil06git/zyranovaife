/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040814',
          900: '#070D1F',
          800: '#0C1631',
          700: '#132248',
        },
        electric: {
          500: '#2563EB',
          400: '#3B82F6',
          300: '#60A5FA',
        },
        cyanbrand: {
          500: '#06B6D4',
          400: '#22D3EE',
          300: '#67E8F9',
        },
        purplebrand: {
          600: '#7C3AED',
          500: '#8B5CF6',
          400: '#A78BFA',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'zyra-gradient': 'linear-gradient(135deg, #040814 0%, #0C1631 55%, #16183D 100%)',
        'zyra-accent': 'linear-gradient(135deg, #2563EB 0%, #06B6D4 55%, #8B5CF6 100%)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(34, 211, 238, 0.35)',
        'glow-purple': '0 0 45px -12px rgba(139, 92, 246, 0.35)',
      },
    },
  },
  plugins: [],
};
