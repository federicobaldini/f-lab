import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Powder Diffraction',
  summary: 'Powder patterns, phase identification and quantitative phase analysis.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['chemistry/crystallography/structure-factors'],
  tags: ['powder diffraction', 'phase identification', 'Rietveld refinement'],
  outline: [
    'Powder patterns and instruments',
    'Phase identification; quantitative analysis',
    'Rietveld refinement',
  ],
})
