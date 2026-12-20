/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: '#0e1526',
        fg: '#f0e9dc',
        accent: '#dcaa3f',
        ember: '#e3552a',
        success: '#4caf78',
        surface: '#161f34',
        surfaceRaised: '#1c2740',
        muted: '#a99f8f',
        borderc: '#2b3550',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
