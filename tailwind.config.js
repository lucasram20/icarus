/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#B9FF66',
        "background-light": "#FFFFFF",
        "background-dark": "#000000",
        "neutral-dark": "#191A23",
        "neutral-light": "#F3F3F3",
        "border-light": "#191A23",
        "border-dark": "#FFFFFF"
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "1.25rem",
        lg: "1.25rem",
        xl: "2rem",
        '2xl': "2.5rem",
        '3xl': '3rem'
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
