import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'navy-deep': '#00103f',
        'navy-mid': '#122750',
        'navy-light': '#344266',
        'brand-slate': '#5e6b87',
        'brand-muted': '#96a1b3',
        'light-border': '#c3c9d5',
        'off-white': '#f4f5f7',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-plus-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero-desktop': ['64px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'hero-mobile': ['40px', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'fade-up': 'fadeUp 0.5s ease forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'blueprint-grid':
          'linear-gradient(rgba(52,66,102,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(52,66,102,0.35) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-40': '40px 40px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08), 0 0 0 1px rgba(195,201,213,0.5)',
        'card-dark': '0 1px 3px rgba(0,0,0,0.3), 0 0 0 1px rgba(52,66,102,0.6)',
      },
    },
  },
  plugins: [],
}

export default config
