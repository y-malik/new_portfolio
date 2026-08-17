/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#080b14',
          900: '#0d1220',
          800: '#131a2c',
          700: '#1b2440',
          600: '#28345a',
          500: '#3a4a7a',
        },
        slate: {
          850: '#172032',
        },
        amber: {
          400: '#f2b84b',
          500: '#e8a52e',
          600: '#c98a1e',
        },
        teal: {
          300: '#7fe0d1',
          400: '#4ecdb8',
          500: '#2fb3a0',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Sora"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.5' }],
        sm: ['0.875rem', { lineHeight: '1.6' }],
        base: ['1rem', { lineHeight: '1.7' }],
        lg: ['1.125rem', { lineHeight: '1.7' }],
        xl: ['1.25rem', { lineHeight: '1.6' }],
        '2xl': ['1.5rem', { lineHeight: '1.4' }],
        '3xl': ['1.875rem', { lineHeight: '1.3' }],
        '4xl': ['2.25rem', { lineHeight: '1.2' }],
        '5xl': ['3rem', { lineHeight: '1.1' }],
        '6xl': ['3.75rem', { lineHeight: '1.05' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      maxWidth: {
        content: '72rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(8,11,20,0.06), 0 8px 24px -8px rgba(8,11,20,0.18)',
        'card-hover': '0 2px 4px rgba(8,11,20,0.08), 0 16px 40px -12px rgba(8,11,20,0.28)',
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(circle at top, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
