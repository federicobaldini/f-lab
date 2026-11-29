import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Power Quality',
  summary: 'Interruptions, voltage dips, harmonics and their measurement, and passive and active filters.',
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['engineering/power-systems/power-flow', 'math/fourier-analysis/fourier-series'],
  tags: ['power quality', 'harmonics', 'voltage dip', 'active filter', 'THD'],
  outline: [
    'Interruptions and dips',
    'Harmonics; THD',
    'Passive and active filters',
  ],
})
