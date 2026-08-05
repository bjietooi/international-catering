/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1200px',
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        // Warm charcoal inks
        ink: '#161410',
        charcoal: '#23201A',
        coal: '#2E2A22',
        // Creams & parchment
        cream: '#FBF8F2',
        linen: '#F5EFE3',
        sand: '#EBE1CF',
        // Deep burgundy brand accent (matches the red INTERNATIONAL CATERING logo)
        brand: {
          DEFAULT: '#8E2420',
          light: '#CB6B5B', // warm brick — for accents on dark backgrounds
          soft: '#EBD7D2', // soft rosy tint — chip / card backgrounds on light
          dark: '#6B1714',
          deep: '#4A1310', // very deep wine — rich dark sections
        },
        // Supporting warm tones
        clay: '#A4622E',
        muted: '#6F6A5E',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.02', letterSpacing: '-0.01em' }],
        '8xl': ['6rem', { lineHeight: '1', letterSpacing: '-0.015em' }],
        '9xl': ['8rem', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
      },
      letterSpacing: {
        widest: '0.28em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      boxShadow: {
        soft: '0 18px 50px -28px rgba(30, 24, 12, 0.45)',
        lift: '0 30px 80px -40px rgba(30, 24, 12, 0.55)',
        brand: '0 20px 60px -30px rgba(142, 36, 32, 0.55)',
      },
      backgroundImage: {
        'hero-fade':
          'linear-gradient(180deg, rgba(22,20,16,0.20) 0%, rgba(22,20,16,0.45) 45%, rgba(22,20,16,0.86) 100%)',
        'brand-line':
          'linear-gradient(90deg, transparent, rgba(203,107,91,0.65), transparent)',
        'grain':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(1.06)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        kenburns: {
          '0%': { transform: 'scale(1.03) translate3d(0, 0, 0)' },
          '100%': { transform: 'scale(1.16) translate3d(-2.2%, -2%, 0)' },
        },
        kenburns2: {
          '0%': { transform: 'scale(1.16) translate3d(2.2%, 1.6%, 0)' },
          '100%': { transform: 'scale(1.03) translate3d(0, 0, 0)' },
        },
        // A glare streak that glides across the LTO pill, then rests for the rest
        // of the cycle — "shiny once in a while" rather than a constant shimmer.
        glint: {
          '0%': { transform: 'translateX(-160%) skewX(-18deg)', opacity: '0' },
          '6%': { opacity: '1' },
          '38%': { opacity: '1' },
          '45%': { transform: 'translateX(460%) skewX(-18deg)', opacity: '0' },
          '100%': { transform: 'translateX(460%) skewX(-18deg)', opacity: '0' },
        },
        // Gentle cloth flutter for the SG flag (slight overscale hides the sway at the edges).
        flutter: {
          '0%, 100%': { transform: 'rotate(-0.6deg) skewY(-0.35deg) scale(1.06)' },
          '50%': { transform: 'rotate(0.6deg) skewY(0.35deg) scale(1.06)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in': 'fade-in 1.1s ease both',
        'scale-in': 'scale-in 1.4s cubic-bezier(0.16,1,0.3,1) both',
        marquee: 'marquee 38s linear infinite',
        float: 'float 7s ease-in-out infinite',
        kenburns: 'kenburns 13s ease-in-out infinite alternate',
        kenburns2: 'kenburns2 13s ease-in-out infinite alternate',
        flutter: 'flutter 5s ease-in-out infinite',
        glint: 'glint 7s ease-in-out infinite',
        'border-flow': 'shimmer 4s linear infinite',
      },
    },
  },
  plugins: [],
}
