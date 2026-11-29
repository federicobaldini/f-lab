import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Tolerances, Fits and Surface Finish',
  summary: 'ISO limits and fits, geometric tolerances and roughness parameters.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/technical-drawing/dimensioning', 'math/statistics/descriptive-statistics'],
  tags: ['tolerance', 'fit', 'geometric tolerancing', 'surface roughness'],
  outline: [
    'ISO limits and fits; hole and shaft basis',
    'Geometric tolerances',
    'Roughness parameters and indication',
  ],
})
