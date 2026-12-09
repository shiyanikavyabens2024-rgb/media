/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            DEFAULT: '#398EAA',
            50: '#F0F7F9',
            100: '#E1F0F4',
            200: '#BDE0E9',
            300: '#8DC7D8',
            400: '#5BAFC4',
            500: '#398EAA',
            600: '#2C738B',
            700: '#235A6D',
            800: '#1C4554',
            900: '#14333E',
            dark: '#1c4d5d',
          },
          gold: {
            DEFAULT: '#F9B735',
            50: '#FEF9ED',
            100: '#FDF2D5',
            200: '#FBE4A8',
            300: '#FAD57B',
            400: '#F9C64E',
            500: '#F9B735',
            600: '#E09916',
            700: '#B0740E',
            800: '#82530E',
            900: '#58370E',
          },
          beige: {
            DEFAULT: '#E6D2B1',
            50: '#FAF7F2',
            100: '#F4ECE1',
            200: '#E6D2B1',
            300: '#D6BA8E',
            400: '#C7A26D',
            500: '#B28A53',
          },
          charcoal: {
            DEFAULT: '#101820',
            50: '#F4F5F6',
            100: '#E4E6E8',
            200: '#C5C9CD',
            300: '#9DA3A9',
            400: '#6E767E',
            500: '#464E55',
            600: '#2C333B',
            700: '#1E252C',
            800: '#151C22',
            900: '#101820',
            950: '#090E13',
          },
          canvas: '#F7F8F6',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        display: ['Plus Jakarta Sans', 'Cabinet Grotesk', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 35px -5px rgba(57, 142, 170, 0.4)',
        'glow-gold': '0 0 35px -5px rgba(249, 183, 53, 0.45)',
        'premium': '0 20px 40px -15px rgba(16, 24, 32, 0.08)',
        'premium-hover': '0 30px 60px -15px rgba(16, 24, 32, 0.14)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'float-reverse': 'float-reverse 8s ease-in-out infinite',
        'spin-slow': 'spin 25s linear infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(3deg)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(14px) rotate(-3deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.9', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        }
      }
    },
  },
  plugins: [],
}
