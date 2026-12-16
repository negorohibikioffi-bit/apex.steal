import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 1500, sourcemap: false },
  server: { host: '0.0.0.0', port: 5173 },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
});
