<script setup lang="ts">
/**
 * Print sheet for the figures of the book. It is not linked from the site: the Book page opens it in a
 * hidden frame (src/book/figures.ts), and `npm run book` in a headless browser (build/book-figures.ts).
 * Modules are opened one after the other, because together they are too heavy for one page.
 *
 * The figures are the live components in their initial state. Captions are handed over as data and
 * set by LaTeX; controls that mean nothing on paper are hidden.
 */
import { nextTick, onMounted, shallowRef, useTemplateRef, type Component } from 'vue'
import { moduleById } from '@/registry'
import { capturePng } from '@/book/capture'
import type { CaptionNode } from '@/book/latex'
import type {} from '@/book/figures'

// Browsers pause animation frames in hidden frames and tabs, and some figures draw in them.
window.requestAnimationFrame = (draw) => window.setTimeout(() => draw(performance.now()), 16)
window.cancelAnimationFrame = (id) => clearTimeout(id)

const page = shallowRef<{ id: string; content: Component } | null>(null)
const stock = useTemplateRef<HTMLElement>('stock')
const sheet = useTemplateRef<HTMLElement>('sheet')

function captionNodes(parent: Node): CaptionNode[] {
  const out: CaptionNode[] = []
  for (const node of parent.childNodes) {
    if (node instanceof Text) out.push(node.data)
    else if (node instanceof HTMLElement) {
      // KaTeX keeps the source of a formula in its MathML annotation.
      const math = node.classList.contains('tex') || node.classList.contains('katex') ? node.querySelector('annotation') : null
      if (math) out.push({ math: math.textContent ?? '' })
      else out.push({ tag: node.tagName.toLowerCase(), children: captionNodes(node) })
    }
  }
  return out
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Wait until phase portraits are painted and the DOM has been quiet for a moment. */
async function settled(root: HTMLElement, quiet = 250) {
  let last = performance.now()
  const observer = new MutationObserver(() => (last = performance.now()))
  observer.observe(root, { childList: true, subtree: true, attributes: true, characterData: true })
  const painting = () =>
    [...root.querySelectorAll('.domain-coloring')].some((e) => e.classList.contains('busy') || !e.querySelector('canvas')?.hasAttribute('width'))
  while (painting() || performance.now() - last < quiet) await pause(50)
  observer.disconnect()
  await document.fonts.ready
}

let figures: HTMLElement[] = []

async function show(index: number) {
  sheet.value!.replaceChildren(figures[index]!)
  await settled(sheet.value!)
  const { width, height } = sheet.value!.getBoundingClientRect()
  return { width: Math.ceil(width), height: Math.ceil(height) + 1 }
}

onMounted(() => {
  document.documentElement.dataset.theme = 'light'
  window.bookFigures = {
    show,
    async capture(index) {
      await show(index)
      return capturePng(sheet.value!)
    },
    async open(id) {
      const load = moduleById.get(id)?.load
      if (!load) throw new Error(`"${id}" is not a written module`)
      sheet.value!.replaceChildren()
      page.value = { id, content: (await load()).default }
      await nextTick()
      await settled(stock.value!)
      figures = [...stock.value!.querySelectorAll<HTMLElement>('.figure')]
      return figures.map((figure) => {
        const caption = figure.querySelector('figcaption')
        const nodes = caption ? captionNodes(caption) : []
        caption?.remove()
        for (const chips of figure.querySelectorAll('.chips')) if (!chips.querySelector('.chip.active, :scope > :not(.chip)')) chips.classList.add('print-hidden')
        return nodes
      })
    },
  }
})
</script>

<template>
  <Teleport to="body">
    <div class="book-print">
      <div ref="sheet" class="book-sheet" />
      <div ref="stock" class="book-stock">
        <component :is="page.content" v-if="page" :key="page.id" />
      </div>
    </div>
  </Teleport>
</template>

<style>
/* Unscoped: the sheet replaces the whole page, and it restyles figures of every module. */
body:has(> .book-print) {
  margin: 0;
  background: #fff;
}
body:has(> .book-print) > #app {
  display: none;
}
.book-print {
  --bg: #fff;
  --surface: #fff;
}
.book-sheet,
.book-stock {
  width: 600px;
}
/* Still laid out, so that figures draw at their final size, but outside the printed page. */
.book-stock {
  position: absolute;
  top: 0;
  left: -5000px;
  height: 0;
  overflow: hidden;
}
/* Only the figures are needed; laying out the text would be slow. */
.book-stock .prose > :not(.figure) {
  display: none;
}
.book-print .figure {
  margin: 0;
  padding: 4px;
  border: 0;
  justify-content: center;
}
.book-print .figure-controls {
  border-top: 0;
  padding-top: 0;
}
/* On paper a preset button is only the name of what is shown. */
.book-print .chip:not(.active),
.book-print .btn,
.book-print .print-hidden,
.book-print input[type='range'] {
  display: none;
}
.book-print .chip.active {
  background: none;
  color: var(--ink);
  border-color: var(--line-strong);
}
</style>
