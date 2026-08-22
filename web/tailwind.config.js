/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        coal: 'var(--coal)',
        bone: 'var(--bone)',
        mist: 'var(--mist)',
        volt: 'var(--volt)',
        flare: 'var(--flare)',
        line: 'var(--line)',
      },
    },
  },
  plugins: [],
}
