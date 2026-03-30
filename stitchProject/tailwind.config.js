/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#060e20',
        surface: '#060e20',
        'surface-container-low': '#091328',
        'surface-container-high': '#141f38',
        'surface-container-highest': '#192540',
        'surface-variant': '#192540',
        'surface-bright': '#1f2b49',
        'surface-container-lowest': '#000000',
        
        primary: '#97a9ff',
        'primary-container': '#859aff',
        'primary-dim': '#3e65ff',
        'on-primary': '#002283',
        
        secondary: '#dd8bfb',
        'secondary-container': '#6e208c',
        'secondary-dim': '#ce7eec',
        
        tertiary: '#96f8ff',
        'tertiary-container': '#00f1fd',
        'tertiary-dim': '#00e2ed',
        
        'on-surface': '#dee5ff',
        'on-surface-variant': '#a3aac4',
        
        outline: '#6d758c',
        'outline-variant': '#40485d',
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'lg': '1rem',
        'xl': '3rem',
        'md': '1.5rem',
      },
      spacing: {
        '8': '2.75rem',
        '16': '5.5rem',
        '20': '7rem',
      },
    },
  },
  plugins: [],
}
