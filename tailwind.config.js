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
          DEFAULT: '#087F8C',
          dark: '#066671',
          deeper: '#044E57',
          light: '#0E9AA9',
        },
        mint: {
          DEFAULT: '#DFF5F0',
          50: '#F1FBF8',
          100: '#DFF5F0',
          200: '#BEEAE0',
        },
        softblue: {
          DEFAULT: '#DCEBFA',
          50: '#EFF6FD',
          100: '#DCEBFA',
          200: '#B9D7F5',
        },
        canvas: '#F8FAFC',
        ink: {
          DEFAULT: '#172B3A',
          muted: '#4A6073',
          subtle: '#708496',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(23, 43, 58, 0.04), 0 8px 24px -4px rgba(23, 43, 58, 0.06)',
        'card-hover': '0 4px 12px rgba(8, 127, 140, 0.08), 0 16px 32px -8px rgba(23, 43, 58, 0.1)',
        soft: '0 2px 10px rgba(23, 43, 58, 0.05)',
        float: '0 24px 48px -12px rgba(23, 43, 58, 0.14)',
      },
      keyframes: {
        fadeSlideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scanBeam: {
          '0%': { top: '6%', opacity: '0.7' },
          '50%': { top: '88%', opacity: '1' },
          '100%': { top: '6%', opacity: '0.7' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'page-enter': 'fadeSlideUp 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scan-beam': 'scanBeam 2.2s ease-in-out infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
