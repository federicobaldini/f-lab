import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Power and Refrigeration Cycles',
  summary: 'Rankine and vapour-compression cycles and their improvements.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/applied-thermodynamics/properties-of-fluids'],
  tags: ['Rankine cycle', 'vapour-compression refrigeration', 'COP', 'heat pump'],
  outline: [
    'Rankine cycle; superheat, reheat, regeneration',
    'Vapour-compression cycle; COP',
    'Heat pumps',
  ],
})
