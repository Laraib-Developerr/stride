import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite runs and builds the app. Tailwind CSS v4 is added as a plugin (no tailwind.config.js needed:
// the design tokens live in src/index.css under @theme).
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
