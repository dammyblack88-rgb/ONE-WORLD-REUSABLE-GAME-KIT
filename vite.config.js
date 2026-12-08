import { defineConfig } from 'vite';

export default defineConfig({
  root: 'game',
  base: './',
  publicDir: 'public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    target: 'es2022',
    sourcemap: false
  },
  server: {
    host: '0.0.0.0'
  }
});
