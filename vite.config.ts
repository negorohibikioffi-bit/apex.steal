import { defineConfig, type Plugin } from 'vite';

/** フォントCSSから woff(旧形式) の参照を除き、woff2 のみを成果物に含める (サイズ半減) */
const stripWoff = (): Plugin => ({
  name: 'strip-woff-fallback',
  enforce: 'pre',
  transform(code, id) {
    if (id.includes('@fontsource') && id.endsWith('.css')) {
      return { code: code.replace(/,\s*url\([^)]*?\.woff\)\s*format\(['"]woff['"]\)/g, ''), map: null };
    }
    return null;
  },
});

export default defineConfig({
  base: './',
  plugins: [stripWoff()],
  build: { target: 'es2022', chunkSizeWarningLimit: 1500, sourcemap: false },
  server: { host: '0.0.0.0', port: 5173 },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
});
