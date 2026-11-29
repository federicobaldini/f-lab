import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Lubrication Theory',
  summary: 'Thin-film flow and the Reynolds equation for bearings.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/fluid-mechanics/pipe-flow'],
  tags: ['lubrication', 'Reynolds equation', 'journal bearing'],
  outline: [
    'Thin-film approximation',
    'Reynolds equation; slider and journal bearings',
  ],
})
