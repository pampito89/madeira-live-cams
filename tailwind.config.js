/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#202522',
        ocean: '#24563D',
        panel: '#F5F1E8',

        forest: '#173D2B',
        leaf: '#4E7D59',
        moss: '#B7CBAA',
        clay: '#D49A69',
        lava: '#A94B34',
        mist: '#E7EDE4',

        canvas: '#010102',
        surface1: '#0f1011',
        surface2: '#141516',
        surface3: '#18191a',
        surface4: '#191a1b',
        hairline: '#23252a',
        hairlineStrong: '#34343a',
        ink: '#f7f8f8',
        inkMuted: '#d0d6e0',
        inkSubtle: '#8a8f98',
        inkTertiary: '#62666d',
        accent: '#5e6ad2',
        accentHover: '#828fff',
        statusOk: '#27a644',
      },
    },
  },
  plugins: [],
};