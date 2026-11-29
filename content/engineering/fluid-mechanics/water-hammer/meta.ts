import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Unsteady Flow and Water Hammer',
  summary: 'Elastic waves in pressurised pipes, valve closure and the method of characteristics.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/fluid-mechanics/pipe-flow', 'physics/waves-and-optics/wave-equation'],
  tags: ['water hammer', 'surge', 'method of characteristics', 'Joukowsky equation'],
  outline: [
    'Wave speed in elastic pipes',
    'Joukowsky overpressure; fast and slow closure',
    'Method of characteristics',
  ],
})
