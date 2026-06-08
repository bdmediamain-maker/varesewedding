/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A96E',
          dark: '#8B7355',
          light: '#E8D5B0',
          muted: '#D4AF37',
        },
        cream: {
          DEFAULT: '#F9F6F1',
          dark: '#F0EBE2',
          sage: '#E2E8E4',
        },
        ink: {
          DEFAULT: '#1C1C1C',
          body: '#2C2C2C',
          muted: '#6B6B6B',
        },
        border: '#E0D5C5',
        parchment: '#FDFCF8',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Lato', 'Arial', 'sans-serif'],
        script: ['Great Vibes', 'cursive'],
      },
      fontSize: {
        xs: ['13px', { lineHeight: '1.6', letterSpacing: '0.05em' }],
        sm: ['15px', { lineHeight: '1.8', letterSpacing: '0' }],
        base: ['16px', { lineHeight: '1.8', letterSpacing: '0' }],
        md: ['18px', { lineHeight: '1.5', letterSpacing: '0.03em' }],
        lg: ['24px', { lineHeight: '1.3', letterSpacing: '0.05em' }],
        xl: ['32px', { lineHeight: '1.2', letterSpacing: '0.15em' }],
        '2xl': ['42px', { lineHeight: '1.15', letterSpacing: '0.05em' }],
        '3xl': ['52px', { lineHeight: '1.1', letterSpacing: '0.02em' }],
        '4xl': ['72px', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
      },
      spacing: {
        18: '72px',
        22: '88px',
        30: '120px',
      },
      maxWidth: {
        site: '1200px',
        narrow: '900px',
        text: '720px',
        prose: '680px',
      },
      borderRadius: {
        DEFAULT: '0px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        '2xl': '40px',
        full: '9999px',
      },
      backdropBlur: {
        nav: '12px',
        glass: '16px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        DEFAULT: '300ms',
        slow: '600ms',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A96E 0%, #8B7355 100%)',
        'dark-gradient': 'linear-gradient(180deg, #1C1C1C 0%, #2C2A26 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
        'scale-in': 'scaleIn 0.5s ease forwards',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};
