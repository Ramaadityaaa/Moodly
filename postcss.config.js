// postcss.config.js
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

// Secara manual impor konfigurasi tailwind Anda
import tailwindConfig from './tailwind.config.js';

export default {
  plugins: [
    // Teruskan objek konfigurasi langsung ke plugin tailwindcss
    tailwindcss(tailwindConfig),
    autoprefixer,
  ],
};