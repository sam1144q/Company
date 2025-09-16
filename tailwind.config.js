/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ncs-blue': '#023c6c',
        'ncs-green': '#66ac4c',
      },
    },
  },
  plugins: [],
}