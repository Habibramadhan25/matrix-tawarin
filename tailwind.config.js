/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neo: {
          bg: '#D4E7FE',
          primary: '#B8F04A',   // Lime (Quick Wins)
          secondary: '#A5C7FF', // Blue (Major Projects)
          accent: '#FF8A65',    // Orange
          highlight: '#FFE36E', // Yellow (Fill-ins)
          danger: '#FF6B6B',    // Red (Tunda / Hindari)
          text: '#171717',
          border: '#171717',
          card: '#FFFFFF',
          dark: '#171717',
        }
      },
      fontFamily: {
        sans: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neo-sm': '2px 2px 0px 0px #171717',
        'neo': '4px 4px 0px 0px #171717',
        'neo-md': '5px 5px 0px 0px #171717',
        'neo-lg': '6px 6px 0px 0px #171717',
        'neo-xl': '8px 8px 0px 0px #171717',
      }
    },
  },
  plugins: [],
}
