/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#e0f2fe',
          500: '#1d72f2', 
          600: '#1557ba', 
          DEFAULT: '#1d72f2',
        },
        slate: {
          500: '#6b7280',
          800: '#374151',
          900: '#1a1a1a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'figma-sm': '4px',
        'figma-md': '8px',
        'figma-lg': '12px',
      }
    },
  },
  plugins: [],
}
