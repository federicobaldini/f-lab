import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Bloch’s Theorem and Energy Bands',
  summary: 'Electrons in a periodic potential, Bloch waves, band gaps and the distinction between metals, insulators and semiconductors.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/condensed-matter/free-electron-gas', 'physics/condensed-matter/crystal-lattices'],
  tags: ['Bloch theorem', 'band gap', 'energy band', 'Kronig-Penney', 'tight binding'],
  outline: [
    'Bloch’s theorem',
    'Nearly free electrons and tight binding; Kronig–Penney',
    'Metals, insulators, semiconductors',
  ],
})
