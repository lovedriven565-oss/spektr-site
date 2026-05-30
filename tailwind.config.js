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
        primary: '#1E3A5F',
        'primary-dark': '#132a4a',
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        gold: {
          50: '#fbf7f0',
          100: '#f5edd8',
          200: '#ead8b0',
          300: '#dec08a',
          400: '#d4a76a',
          500: '#C9A96E',
          600: '#b08d55',
          700: '#8f7244',
          800: '#735c3a',
          900: '#5e4c31',
        },
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#1E3A5F',
          950: '#0f2035',
        },
        cream: '#FAFBFC',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, var(--tw-gradient-stops))',
        'gradient-cta': 'linear-gradient(135deg, #1E3A5F 0%, #059669 100%)',
        'gradient-gold': 'linear-gradient(135deg, #C9A96E 0%, #b08d55 100%)',
      },
      letterSpacing: {
        widest: '.25em',
      },
    },
  },
  plugins: [],
}
