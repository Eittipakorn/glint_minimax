/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#F5F7FA',
        'background-white': '#FFFFFF',
        primary: '#4F46E5',
        'primary-hover': '#4338CA',
        secondary: '#A5F3FC',
        'secondary-dark': '#67E8F9',
        lavender: '#DDD6FE',
        'lavender-dark': '#A78BFA',
        accent: '#14B8A6',
        'accent-dark': '#0D9488',
        'text-heading': '#111827',
        'text-body': '#4B5563',
        'text-light': '#9CA3AF',
      },
      fontFamily: {
        heading: ['Syne', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 20px 25px -5px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 40px rgba(79, 70, 229, 0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
