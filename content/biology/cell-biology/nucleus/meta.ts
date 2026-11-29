import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Nucleus',
  summary: 'Nuclear envelope and pores, chromatin, the nucleolus, and nuclear import and export.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['biology/cell-biology/cells-and-microscopy', 'biology/molecular-biology/genome-organisation'],
  tags: ['nucleus', 'nuclear pore', 'chromatin', 'nucleolus', 'importin'],
  outline: [
    'Envelope, lamina, pores',
    'Euchromatin, heterochromatin, nucleolus',
    'Nuclear import and export; Ran',
  ],
})
