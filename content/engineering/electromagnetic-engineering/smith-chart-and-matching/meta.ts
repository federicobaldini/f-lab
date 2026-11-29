import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Smith Chart and Impedance Matching',
  summary: 'Reading the Smith chart and designing lumped and stub matching networks.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/electromagnetic-engineering/transmission-lines', 'math/complex-analysis/mobius-transformations'],
  tags: ['Smith chart', 'impedance matching', 'stub matching', 'quarter-wave transformer'],
  outline: [
    'Smith chart as a Möbius map; figure: interactive Smith chart',
    'L-networks',
    'Stub and quarter-wave matching',
  ],
})
