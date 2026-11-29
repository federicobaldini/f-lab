import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Photosynthesis: The Light Reactions',
  summary: 'Pigments, photosystems, the Z-scheme, linear and cyclic electron flow and chloroplast ATP synthase.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/plant-biology/plant-cell', 'biology/biochemistry/bioenergetics'],
  tags: ['photosynthesis', 'photosystem', 'Z-scheme', 'chlorophyll', 'light reactions'],
  outline: [
    'Pigments and absorption spectra',
    'PSII, cytochrome b₆f, PSI; Z-scheme',
    'Cyclic flow; photoprotection',
  ],
})
