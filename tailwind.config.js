/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Nova paleta clean - Dark Sophisticated
        ink: {
          950: '#040406',
          900: '#0a0a0d',
          850: '#101014',
          800: '#16161a',
          700: '#1c1c20',
        },
        // Cores principais - substituindo neon por primárias sofisticadas
        primary: {
          DEFAULT: '#8b5cf6',
          foreground: '#f8fafc',
          50: '#f3f4f6',
          100: '#e5e7eb',
        },
        secondary: {
          DEFAULT: '#0891b2',
          foreground: '#0f172a',
          50: '#f0f9ff',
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
        // Compatibilidade: componentes usam classes neon (Projects, Downloads, etc.)
        // mapeadas para a paleta primary para manter o design coerente
        neon: {
          DEFAULT: '#8b5cf6',
          soft: '#a78bfa',
        },
        // Novas cores clean
        surface: {
          DEFAULT: '#0f0f14',
          subtle: '#1a1a20',
        },
        info: {
          DEFAULT: '#06b6d4',
          muted: '#93c5dc',
        },
        success: {
          DEFAULT: '#22c55e',
          muted: '#86efac',
        },
        warning: {
          DEFAULT: '#f59e0b',
          muted: '#fbbf24',
        },
        error: {
          DEFAULT: '#ef4444',
          muted: '#f87171',
        },
      },
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        body: ['Space Grotesk', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        // Sombras mais sutis - clean
        glow: '0 0 0 1px rgba(139, 92, 246, 0.15), 0 8px 20px -10px rgba(0, 0, 0, 0.4)',
        'glow-sm': '0 0 0 1px rgba(139, 92, 246, 0.1), 0 6px 14px -8px rgba(0, 0, 0, 0.3)',
        'glow-card': '0 4px 12px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(139, 92, 246, 0.1)',
        'glow-cyan': '0 0 20px rgba(6, 182, 212, 0.4)',
        'inset-card': 'inset 0 1px 0 rgba(255, 255, 255, 0.03)',
        'elevated': '0 10px 40px rgba(0, 0, 0, 0.3)',
        // Sombras para cards e elementos
        card: '0 2px 8px rgba(0, 0, 0, 0.2)',
        input: '0 1px 2px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
        none: '0px',
      },
      keyframes: {
        // Animações mais sutis
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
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
          '0%,100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        aurora: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(4%,-4%) scale(1.05)' },
          '66%': { transform: 'translate(-3%,3%) scale(0.95)' },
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
          '50%': { transform: 'translateY(-8px)' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
        // Nova animação de slide-in
        'slide-in': {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        'fade-in-up': {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'counter-up': {
          '0%': { number: 0 },
          '100%': { number: '{target}' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        bob: 'bob 2s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
        marquee: 'marquee 32s linear infinite',
        'pulse-glow': 'pulse-glow 6s ease-in-out infinite',
        'spin-slow': 'spin-slow 30s linear infinite',
        aurora: 'aurora 20s ease-in-out infinite',
        'gradient-pan': 'gradient-pan 10s ease-in-out infinite',
        shine: 'shine 8s ease-in-out infinite',
        'float-slow': 'float-slow 10s ease-in-out infinite',
        'scale-in': 'scale-in 0.4s ease-out',
        // Novas animações clean
        'slide-in': 'slide-in 0.6s ease-out forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
        'counter-up': 'counter-up 2s ease-out forwards',
      },
    },
  },
  plugins: [],
}