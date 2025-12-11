/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg:     '#0d0d0d',   // overall page background
        paper:  '#1a1a1a',   // card backgrounds
        accent: '#500000',   // maroon highlight
        gold:   '#c9a43d',   // gold hover tint
      },
    },
  },
  plugins: [
    require('@tailwindcss/line-clamp'),
  ],
};