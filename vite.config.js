import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Only these variables reach browser code. REACT_APP_SECRET_KEY must stay out of this list.
  envPrefix: ['VITE_', 'REACT_APP_API_'],
  server: { port: 3000 },
  // Same output folder as before, so hosting settings keep working.
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    css: false,
  },
});
