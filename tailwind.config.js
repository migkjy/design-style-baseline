import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: {
          page: '#2f333a',
          surface: '#ffffff',
          surfaceMuted: '#f7f7f8',
          control: '#f3f3f4',
          controlDark: '#1a1a1a',
        },
        text: {
          primary: '#111111',
          secondary: '#6b6e75',
          muted: '#b6b7bc',
          inverted: '#ffffff',
        },
        border: {
          default: '#e3e4e6',
          muted: '#d4d5d8',
          dark: '#1a1a1a',
        },
        semantic: {
          accent: '#4c5cff',
          online: '#3ccf7c',
          warning: '#f7be48',
          danger: '#ff6363',
        },
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '14px',
        xl: '20px',
        full: '999px',
      },
      spacing: {
        xxs: '4px',
        xs: '6px',
        sm: '10px',
        md: '14px',
        lg: '20px',
        xl: '28px',
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro', 'Segoe UI', 'sans-serif', ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        xs: ['10px', { lineHeight: '14px' }],
        sm: ['12px', { lineHeight: '16px' }],
        base: ['14px', { lineHeight: '20px' }],
        md: ['15px', { lineHeight: '20px' }],
        lg: ['18px', { lineHeight: '24px' }],
      },
      boxShadow: {
        floating: '0 4px 14px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
}

