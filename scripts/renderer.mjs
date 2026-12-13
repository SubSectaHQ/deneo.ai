import { build } from 'vite';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { mkdtempSync, rmSync } from 'node:fs';

export async function renderer() {
  const outDir = mkdtempSync(resolve('node_modules/.deneo-ssr-'));
  try {
    await build({
      configFile: false, publicDir: false, logLevel: 'error',
      resolve: { alias: { '@': resolve('src') } },
      esbuild: { jsx: 'automatic' },
      build: { ssr: 'scripts/render.jsx', outDir, rollupOptions: {
        output: { entryFileNames: 'render.mjs', chunkFileNames: '[name]-[hash].mjs' }
      } },
    });
    return (await import(pathToFileURL(resolve(outDir, 'render.mjs')).href)).render;
  } finally {
    rmSync(outDir, {recursive:true,force:true});
  }
}
