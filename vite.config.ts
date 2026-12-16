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

/** file:// で直接開けるよう、ESM ではなく通常の <script defer> として読み込ませる */
const classicScript = (): Plugin => ({
  name: 'classic-script',
  enforce: 'post',
  transformIndexHtml(html) {
    return html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"');
  },
});

export default defineConfig({
  base: './',
  plugins: [stripWoff(), classicScript()],
  build: { target: 'es2022', chunkSizeWarningLimit: 1500, sourcemap: false, rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } } },
  server: { host: '0.0.0.0', port: 5173 },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
});
