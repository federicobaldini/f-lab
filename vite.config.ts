import { fileURLToPath, URL } from 'node:url'
import Vue from '@vitejs/plugin-vue'
import Markdown from 'unplugin-vue-markdown/vite'
import { defineConfig } from 'vitest/config'
import { setupMarkdown } from './build/markdown'
import { termIndex } from './build/term-index'

export default defineConfig({
  // URL prefix of the deployed site: "/" by default, "/f-lab/" on GitHub Pages (set by the workflow).
  base: process.env.BASE_PATH ?? '/',
  plugins: [
    Vue({ include: [/\.vue$/, /\.md$/] }),
    Markdown({
      headEnabled: false,
      wrapperClasses: 'prose',
      markdownItOptions: { html: true, linkify: false, typographer: true },
      markdownItSetup: setupMarkdown,
    }),
    termIndex(fileURLToPath(new URL('./content', import.meta.url))),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  worker: { format: 'es' },
  // Imported only inside a worker, which hangs if Vite discovers and bundles it after the worker has started.
  optimizeDeps: { include: ['comlink'] },
  server: { watch: { ignored: ['**/dist-book/**'] } },
  // The TeX files of the book builder (vendor/pdftex) are fetched as they are.
  assetsInclude: ['**/*.pack'],
  build: {
    target: 'es2022',
    // KaTeX fonts are tiny; keep them as files so they are cached independently.
    assetsInlineLimit: 2048,
    // Module chunks carry pre-rendered KaTeX HTML; they compress ~6×.
    chunkSizeWarningLimit: 900,
  },
  test: {
    include: ['src/**/*.test.ts', 'content/**/*.test.ts', 'build/**/*.test.ts'],
    environment: 'node',
  },
})
