import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Transformers',
  summary: 'Single- and three-phase transformers, equivalent circuits, tests, regulation, efficiency, vector groups and parallel operation.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/electrical-machines/electromechanical-conversion', 'engineering/circuit-theory/three-phase'],
  tags: ['transformer', 'equivalent circuit', 'short-circuit test', 'vector group', 'autotransformer'],
  outline: [
    'Equivalent circuit; no-load and short-circuit tests',
    'Regulation and efficiency',
    'Three-phase connections and vector groups; parallel operation',
  ],
})
