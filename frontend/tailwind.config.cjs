module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        luxury: {
          gold: '#C8A15A',
          ink: '#0B0F19',
          slate: '#0F172A',
          mist: '#E7E9EE',
        },
      },
      boxShadow: {
        soft: '0 12px 40px rgba(0,0,0,0.12)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
