/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", 
    "./index.html",         
  ],
  darkMode: "media",
  theme: {
    extend: {
      fontFamily: {
        raleway: ["Raleway" , "sans-serif"]
      }
    },
  },
  plugins: [],
};
