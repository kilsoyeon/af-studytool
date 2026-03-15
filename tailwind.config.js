/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/*.html",
    "./**/*.htm",
  ],
  theme: {
    extend: {
      colors: {
        // 커스텀 Orange 색상
        orange: {
          10: '#FFFCFB',
          50: '#FFF1EF',
          100: '#FFE3DF',
          200: '#FFC7BF',
          300: '#FFA296',
          400: '#FF8473',
          500: '#F95D48',
          600: '#E03B25',
          700: '#9E0F02',
          800: '#7C1D05',
          900: '#621400',
          950: '#420D00',
        },
      },
    },
  },
}