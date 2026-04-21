import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: 'class',
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1200px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        // Sugar Beauty — Brand Identity (Section 2)
        pink: {
          DEFAULT: '#E91E8C',
          50: '#FFF5F8',
          100: '#FCE4EC',
          200: '#F8BBD0',
          300: '#F48FB1',
          400: '#F06292',
          500: '#E91E8C',
          600: '#D81B7A',
          700: '#C2185B',
          800: '#AD1457',
          900: '#880E4F',
        },
        crimson: {
          DEFAULT: '#880E4F',
          50: '#FCE4EC',
          100: '#F8BBD0',
          200: '#F48FB1',
          300: '#EC407A',
          400: '#AD1457',
          500: '#880E4F',
          600: '#6D0B3F',
          700: '#560930',
          800: '#3D0622',
          900: '#1A0A10',
        },
        sugar: {
          bg: '#FFF5F8',
          card: '#FFFFFF',
          border: '#F8BBD0',
          'light-pink': '#FCE4EC',
        },
        footer: {
          DEFAULT: '#1A0A10',
        },
        // Text colors
        text: {
          primary: '#333333',
          secondary: '#555555',
          muted: '#777777',
          white: '#FFFFFF',
        },
      },

      fontFamily: {
        tajawal: ['Tajawal', 'sans-serif'],
      },

      borderRadius: {
        'card': '16px',
        'pill': '9999px',
      },

      boxShadow: {
        'card': '0 2px 12px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 8px 24px rgba(233, 30, 140, 0.15)',
        'btn': '0 4px 14px rgba(233, 30, 140, 0.2)',
        'btn-hover': '0 6px 20px rgba(233, 30, 140, 0.35)',
        'nav': '0 2px 20px rgba(0, 0, 0, 0.08)',
        'admin': '0 0 30px rgba(0, 0, 0, 0.1)',
      },

      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'marquee': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        'marquee-rtl': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },

      animation: {
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'fade-in-up': 'fade-in-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'scale-in': 'scale-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-up': 'slide-up 0.3s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'marquee': 'marquee 20s linear infinite',
        'marquee-rtl': 'marquee-rtl 20s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
