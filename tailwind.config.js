const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        page: v('page'), surface: v('surface'), ink: v('ink'), muted: v('muted'), line: v('line'), mist: v('mist'),
        navy: { DEFAULT: v('navy'), 2: v('navy2') },
        brand: { DEFAULT: v('brand'), dark: v('brand-dark'), soft: v('brand-soft'), solid: '#2D4BFF' },
        sun: '#FFC83D',
        accent: { DEFAULT: v('accent'), dark: v('accent-dark'), soft: v('accent-soft') },
        onaccent: v('on-accent'),
        danger: v('danger'),
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', '"Instrument Sans Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['"Source Serif 4 Variable"', 'Charter', '"Iowan Old Style"', 'Georgia', 'serif'],
      },
      boxShadow: { card: 'var(--shadow-card)', lift: 'var(--shadow-lift)' },
      keyframes: {
        fadeUp: { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'none' } },
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        pop: { from: { opacity: 0, transform: 'translateY(-8px) scale(.98)' }, to: { opacity: 1, transform: 'none' } },
        mega: { from: { opacity: 0, transform: 'translateY(-6px)' }, to: { opacity: 1, transform: 'none' } },
        toast: { from: { opacity: 0, transform: 'translateY(16px) scale(.98)' }, to: { opacity: 1, transform: 'none' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-9px)' } },
        grow: { from: { width: '0%' }, to: { width: 'var(--w)' } },
        shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
      },
      animation: {
        'fade-up': 'fadeUp .6s cubic-bezier(.2,.7,.2,1) both',
        'fade-in': 'fadeIn .25s ease both',
        pop: 'pop .22s cubic-bezier(.2,.7,.2,1) both',
        mega: 'mega .18s ease both',
        toast: 'toast .28s cubic-bezier(.2,.7,.2,1) both',
        floaty: 'floaty 7s ease-in-out infinite',
        'floaty-slow': 'floaty 9s ease-in-out -3s infinite',
        grow: 'grow 1.4s cubic-bezier(.2,.7,.2,1) .5s both',
        shimmer: 'shimmer 2.2s linear infinite',
      },
    },
  },
  plugins: [],
};
