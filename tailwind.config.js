/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        atelier: {
          bg: '#FAF8F5',
          surface: '#FFFFFF',
          card: '#F4EFEA',
          'card-warm': '#EAE3D9',
          dark: '#0F0F0E',
          'dark-card': '#1C1C1A',
          'dark-muted': '#2E2D2A',
          text: '#141413',
          muted: '#68645E',
          stone: '#8A857D',
          gold: '#C5A880',
          'gold-dark': '#9E7D53',
          border: '#E5DFD3',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      // STRICT 3 FONT SIZES ACROSS WHOLE SITE
      fontSize: {
        sm: ['0.875rem', { lineHeight: '1.5' }],  // 14px: UI, Body, Buttons, Tags, Metadata, Links
        '2xl': ['1.5rem', { lineHeight: '1.3' }], // 24px: Cards, Subheadings, Modal Titles, Bento Cards
        '5xl': ['3rem', { lineHeight: '1.1' }],   // 48px: Main Section Headlines, Page Titles, Footer
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'fade-in': 'fadeIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
