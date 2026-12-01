import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base works universally across local dev, custom domains, and GitHub Pages (e.g. /RSR-FDroid/)
  base: './',
  build: {
    outDir: 'web',
    emptyOutDir: false,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        knockdock: path.resolve(__dirname, 'knockdock.html'),
        glassdroid: path.resolve(__dirname, 'glassdroid.html'),
        about: path.resolve(__dirname, 'about.html'),
        creator: path.resolve(__dirname, 'creator.html'),
        standalone: path.resolve(__dirname, 'standalone.html')
      }
    }
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true
  }
});
