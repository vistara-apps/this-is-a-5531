/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 15% 95%)',
        accent: 'hsl(170 70% 45%)',
        primary: 'hsl(220 70% 50%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(220 20% 20%)',
        'text-secondary': 'hsl(220 15% 50%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px', 
        'md': '12px',
        'xl': '16px',
        'full': '9999px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'sm': '0 1px 2px hsla(0, 0%, 0%, 0.05)',
        'md': '0 4px 10px hsla(219, 20%, 15%, 0.1)',
        'lg': '0 8px 24px hsla(219, 20%, 15%, 0.12)',
      },
      transitionTimingFunction: {
        'brand': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        'fast': '100ms',
        'base': '200ms',
        'slow': '300ms',
      }
    },
  },
  plugins: [],
}