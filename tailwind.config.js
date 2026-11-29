/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Yellow Green (Primary)
        'y-green': {
          50: 'var(--color-y-50)',
          100: 'var(--color-y-100)',
          200: 'var(--color-y-200)',
          300: 'var(--color-y-300)',
          400: 'var(--color-y-400)',
          500: 'var(--color-y-500)',
          600: 'var(--color-y-600)',
          700: 'var(--color-y-700)',
          800: 'var(--color-y-800)',
          900: 'var(--color-y-900)',
          950: 'var(--color-y-950)',
        },
        // Neutral (Stone / Slate customized to Figma)
        'neutral': {
          50: 'var(--color-n-50)',
          100: 'var(--color-n-100)',
          200: 'var(--color-n-200)',
          300: 'var(--color-n-300)',
          400: 'var(--color-n-400)',
          500: 'var(--color-n-500)',
          600: 'var(--color-n-600)',
          700: 'var(--color-n-700)',
          800: 'var(--color-n-800)',
          900: 'var(--color-n-900)',
          950: 'var(--color-n-950)',
        },
        // Secondary (Rangitoto - Forest Moss)
        'rangitoto': {
          50: 'var(--color-r-50)',
          100: 'var(--color-r-100)',
          200: 'var(--color-r-200)',
          300: 'var(--color-r-300)',
          400: 'var(--color-r-400)',
          500: 'var(--color-r-500)',
          600: 'var(--color-r-600)',
          700: 'var(--color-r-700)',
          800: 'var(--color-r-800)',
          900: 'var(--color-r-900)',
          950: 'var(--color-r-950)',
        },
        // Accent (Gooseberry)
        'gooseberry': {
          50: 'var(--color-a-50)',
          100: 'var(--color-a-100)',
          200: 'var(--color-a-200)',
          300: 'var(--color-a-300)',
          400: 'var(--color-a-400)',
          500: 'var(--color-a-500)',
          600: 'var(--color-a-600)',
        },
        // Functional States
        'state-success': {
          1: 'var(--color-s-1)',
          2: 'var(--color-s-2)',
          10: 'var(--color-s-10)',
        },
        'state-warning': {
          1: 'var(--color-w-1)',
          2: 'var(--color-w-2)',
          10: 'var(--color-w-10)',
        },
        'state-info': {
          1: 'var(--color-i-1)',
          2: 'var(--color-i-2)',
          10: 'var(--color-i-10)',
        },
        'state-error': {
          1: 'var(--color-e-1)',
          2: 'var(--color-e-2)',
          10: 'var(--color-e-10)',
        },
        // Complementarios
        'comp': {
          1: '#ac6440',
          2: '#8956cf',
          3: '#4eabcb',
          4: '#c4a417',
          5: '#de4c8a',
          6: '#47b090',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'btn-sm': '6px',
        'btn-md': '8px',
        'btn-lg': '10px',
        'btn-xl': '12px',
      }
    },
  },
  plugins: [],
}
