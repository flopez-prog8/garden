/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noche: '#08080d',
        papel: '#111119',
        papelClaro: '#171722',
        borde: '#232331',
        violeta: '#8b5cf6',
        violetaClaro: '#a78bfa',
        neon: '#c084fc',
        tinta: '#e7e7f0',
        tintaSuave: '#8b8b9e',
      },
      fontFamily: {
        serif: ['"Shippori Mincho"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 14px rgba(139, 92, 246, 0.28)',
        glowFuerte: '0 0 26px rgba(139, 92, 246, 0.50)',
      },
    },
  },
  plugins: [],
};
