/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  // 👇 Añade esto para compatibilidad con html2canvas
  safelist: [],
  corePlugins: {
    preflight: true,
  },
  plugins: [],
  
  // 👇 Esta línea es la clave
  future: {
    disableColorVariables: true,
  },
}
