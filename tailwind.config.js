/** @type {import('tailwindcss').Config} */
export default {
  // Beri tahu Tailwind di mana saja class CSS Anda digunakan.
  content: [
    // Path ini sekarang benar karena file config ada di root proyek.
    "./resources/views/**/*.blade.php",
    "./resources/js/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

