import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const rootDir = resolve(import.meta.dirname)
const srcDir = resolve(rootDir, 'src')

const outDir = resolve(rootDir, '..', '..', 'dist', 'lib')

export default defineConfig({
  resolve: {
    alias: {
      '@root': rootDir,
      '@src': srcDir,
      '@assets': resolve(srcDir, 'assets'),
    },
  },
  build: {
    lib: {
      name: 'ContentScript',
      fileName: 'content',
      formats: ['iife'],
      entry: resolve(srcDir, 'content.ts'),
    },
    outDir,
  }
})