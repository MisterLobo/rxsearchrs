import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import wasm from 'vite-plugin-wasm'
import topLevelAwait from 'vite-plugin-top-level-await'

const rootDir = resolve(import.meta.dirname)
const srcDir = resolve(rootDir, 'src')

const outDir = resolve(rootDir, '..', '..', 'dist', 'lib')

export default defineConfig({
  plugins: [
    wasm(),
    topLevelAwait(),
  ],
  resolve: {
    alias: {
      '@root': rootDir,
      '@src': srcDir,
      '@assets': resolve(srcDir, 'assets'),
    },
  },
  build: {
    lib: {
      name: 'BackgroundScript',
      fileName: 'worker',
      formats: ['es'],
      entry: resolve(srcDir, 'worker.ts'),
    },
    outDir,
  },
})