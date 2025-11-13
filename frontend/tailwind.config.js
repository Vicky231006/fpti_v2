/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        dark: {
          bg: '#000000',
          surface: 'rgba(255, 255, 255, 0.05)',
          'surface-hover': 'rgba(255, 255, 255, 0.08)',
          text: '#FFFFFF',
          'text-secondary': 'rgba(255, 255, 255, 0.7)',
        },
        light: {
          bg: '#FFFFFF',
          surface: 'rgba(0, 0, 0, 0.03)',
          'surface-hover': 'rgba(0, 0, 0, 0.05)',
          text: '#000000',
          'text-secondary': 'rgba(0, 0, 0, 0.7)',
        },
        accent: '#3B82F6',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      backdropBlur: {
        xl: 'blur(20px)',
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  darkMode: 'class',
}
