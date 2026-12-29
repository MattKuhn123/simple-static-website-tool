import { defineConfig } from 'vite';
export default defineConfig({
  // Relative base path ensures assets load properly on GitHub Pages subpaths
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.js'],
  },
});
