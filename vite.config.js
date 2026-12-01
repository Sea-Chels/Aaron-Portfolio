import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the GitHub Pages project path until www.spudmd.com is renewed;
// then set this to '/' and restore public/CNAME.
const BASE = '/Aaron-Portfolio/';
const PORT = 4517;

export default defineConfig({
  base: BASE,
  plugins: [react()],
  server: { port: PORT, strictPort: true },
  preview: { port: PORT, strictPort: true },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
});
