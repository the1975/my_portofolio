/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        paper: '#F4F3EE', cream: '#EAE7DC', terracotta: '#C86D51',
        sage: { light: '#D8E2DC', dark: '#4A6B5D' },
        ink: '#1C1C1C', muted: '#5C5C58'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        pixel: ['"Pixelify Sans"', 'monospace']
      },
      boxShadow: {
        tactile: '4px 4px 0 0 #1C1C1C',
        'tactile-lg': '8px 8px 0 0 #1C1C1C'
      }
    }
  },
  plugins: []
};
