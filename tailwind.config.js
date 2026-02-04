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
        primary: '#1e40af', // Indigo-600
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, var(--tw-gradient-stops))',
        'gradient-cta': 'linear-gradient(to right, #4f46e5, #06b6d4)',
      },
      gradientColorStops: {
        'indigo-600': '#4f46e5',
        'cyan-500': '#06b6d4',
      },
    },
  },
  plugins: [],
}
