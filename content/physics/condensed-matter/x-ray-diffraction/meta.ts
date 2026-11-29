import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Diffraction by Crystals',
  summary: 'Bragg’s law, the Laue condition and structure factors.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/condensed-matter/crystal-lattices', 'physics/waves-and-optics/diffraction'],
  tags: ['Bragg law', 'Laue condition', 'structure factor', 'X-ray diffraction'],
  outline: [
    'Bragg and Laue formulations',
    'Structure and form factors',
  ],
})
