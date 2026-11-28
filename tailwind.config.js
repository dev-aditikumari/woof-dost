/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#effbf8',
          100: '#d6f5ee',
          200: '#adeadd',
          300: '#7bd8c8',
          400: '#45bfae',
          500: '#26a395',
          600: '#1b837a',
          700: '#196963',
          800: '#185550',
          900: '#174743',
          950: '#072a29',
        },
        sun: {
          50: '#fffbea',
          100: '#fff3c4',
          200: '#ffe685',
          300: '#ffd447',
          400: '#ffbe1a',
          500: '#f79d06',
          600: '#db7602',
          700: '#b65306',
          800: '#94400c',
          900: '#7a350d',
          950: '#461a02',
        },
        cream: '#fffaf0',
        cocoa: '#40342b',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'ui-rounded', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 45px -20px rgba(24, 85, 80, 0.35)',
        card: '0 12px 30px -18px rgba(64, 52, 43, 0.35)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        wag: {
          '0%, 100%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(4deg)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        wag: 'wag 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
