/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fluent UI theme colors
        'fluent-primary': '#0078D4',
        'fluent-primary-dark': '#106EBE',
        'fluent-secondary': '#5B9BD5',
        'fluent-accent': '#8764B8',
        'fluent-neutral-light': '#F3F2F1',
        'fluent-neutral': '#EDEBE9',
        'fluent-neutral-dark': '#323130',
      },
      spacing: {
        'sidebar': '280px',
        'header': '64px',
      }
    },
  },
  plugins: [],
}