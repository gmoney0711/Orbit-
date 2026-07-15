/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0e27',
        foreground: '#f5f5f5',
        card: '#0f1419',
        'card-light': '#131a2e',
        border: '#1a2847',
        'border-light': '#2a3a5a',
        'orbital-blue': '#00d9ff',
        'orbital-blue-dark': '#00a8cc',
        'neon-violet': '#c77dff',
        'neon-violet-dark': '#a060c0',
        accent: '#00d9ff',
        'accent-dark': '#00a8cc',
        muted: '#6b7280',
        'muted-foreground': '#9ca3af',
        destructive: '#ef4444',
      },
      backgroundColor: {
        base: '#0a0e27',
        card: '#0f1419',
      },
      borderColor: {
        base: '#1a2847',
      },
      backgroundImage: {
        'gradient-orbital': 'linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(199, 125, 255, 0.05) 100%)',
        'gradient-card': 'linear-gradient(180deg, rgba(19, 26, 46, 0.8) 0%, rgba(15, 20, 25, 1) 100%)',
      },
      boxShadow: {
        'orbital': '0 0 20px rgba(0, 217, 255, 0.1)',
        'orbital-lg': '0 0 40px rgba(0, 217, 255, 0.15)',
        'card': '0 4px 6px rgba(0, 0, 0, 0.3)',
      },
      animation: {
        'orbit': 'orbit 8s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
      },
      keyframes: {
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      spacing: {
        'safe': 'max(1rem, env(safe-area-inset-bottom))',
      },
    },
  },
  plugins: [
    require('tailwindcss/plugin')(function ({ addBase, addComponents, addUtilities }) {
      addBase({
        '*': {
          '@apply selection:bg-orbital-blue selection:text-background': {},
        },
      });
      
      addUtilities({
        '.text-balance': {
          'text-wrap': 'balance',
        },
        '.no-scrollbar': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },
      });
    }),
  ],
};
