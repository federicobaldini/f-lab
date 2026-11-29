import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Inflammation and Repair',
  summary: 'Acute and chronic inflammation, mediators, systemic effects, regeneration and fibrosis.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/immunology-and-pathology/cell-injury'],
  tags: ['inflammation', 'tissue repair', 'fibrosis', 'acute-phase response', 'fever'],
  outline: [
    'Acute inflammation; mediators',
    'Chronic inflammation; systemic effects',
    'Regeneration, repair, fibrosis',
  ],
})
