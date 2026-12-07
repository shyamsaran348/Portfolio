/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF8',
        wash: '#F1F1EC',
        ink: '#15171C',
        graphite: '#5A606B',
        rule: '#DDDFE3',
        mist: '#DEE5F3',
        cobalt: { DEFAULT: '#2340C8', dark: '#1A2F96' }
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif']
      },
      maxWidth: { page: '72rem' }
    }
  },
  plugins: []
};
