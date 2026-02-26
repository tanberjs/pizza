/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#e63946",
        secondary: "#ffb703",
        dark: "#1d1d1f",
        light: "#f8fafc"
      },
      boxShadow: {
        card: "0 20px 40px rgba(0,0,0,0.15)"
      },
      borderRadius: {
        "xl": "1.25rem"
      }
    }
  },
  plugins: []
};
