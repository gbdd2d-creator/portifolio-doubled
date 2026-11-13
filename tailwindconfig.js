/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta Premium - Dark Professional
        ink: {
          950: '#08080c',
          900: '#0e0e14',
          850: '#14141e',
          800: '#1a1a24',
          700: '#20202a',
        },
        // Cores Principais - Mantendo a identidade DoubleD
        primary: {
          DEFAULT: '#8b5cf6',
          foreground: '#f8fafc',
          50: '#f3f4f6',
          100: '#e5e7eb',
        },
        secondary: {
          DEFAULT: '#06b6d4',
          foreground: '#0c0c10',
          50: '#eff6ff',
          100: '#e0f2fe',
        },
        muted: {
          DEFAULT: '#6b7280',
          foreground: '#d1d5db',
        },
        accent: {
          DEFAULT: '#ec4899',
          soft: '#f472b6',
          50: '#fef2ff',
          100: '#feable',
        },
        card: {
          DEFAULT: '#18181f',
          foreground: '#f1f5f9',
        },
        border: {
          DEFAULT: '#30363d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Archivo', 'system-ui', 'sans-serif'],
        body: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(139, 92, 246, 0.28), 0 18px 50px -20px rgba(139, 92, 246, 0.5)',
        'glow-sm': '0 0 0 1px rgba(139, 92, 255, 0.22), 0 10px 34px -12px rgba(139, 92, 255, 0.45)',
        'glow-card': '0 4px 20px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(139, 92, 246, 0.15)',
        'inset-card': 'inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'elevated': '0 10px 40px rgba(0, 0, 0, 0.3)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        bob: {
          '0%,100%': { transform: 'translateY(-2px)' },
          '50%': { transform: 'translateY(2px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-glow': {
          '0%,100%': { opacity: '0.5' },
          '50%': { opacity: '0.85' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        aurora: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(4%,-4%) scale(1.08)' },
          '66%': { transform: 'translate(-3%,3%) scale(0.96)' },
        },
        'gradient-pan': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shine: {
          '0%': { transform: 'translateX(-120%) skewX(-12deg)' },
          '60%,100%': { transform: 'translateX(220%) skewX(-12deg)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
        'marquee-slow': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        bob: 'bob 1.8s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        marquee: 'marquee 28s linear infinite',
        'pulse-glow': 'pulse-glow 5s ease-in-out infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        'gradient-pan': 'gradient-pan 8s ease-in-out infinite',
        shine: 'shine 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'scale-in': 'scale-in 0.4s ease-out',
        'marquee-slow': 'marquee-slow 32s linear infinite',
      },
    },
  },
  plugins: [],
}