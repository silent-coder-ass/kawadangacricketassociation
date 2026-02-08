/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cricket: {
          dark: "#1e3a8a", // Dark blue
          green: "#10b981", // Emerald green
          light: "#f3f4f6", // Light gray
        }
      }
    },
  },
  plugins: [],
}
