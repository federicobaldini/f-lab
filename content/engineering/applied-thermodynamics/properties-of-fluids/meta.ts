import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Thermodynamic Properties of Fluids',
  summary: 'Vapours and saturation, property tables and diagrams, ideal-gas mixtures.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/applied-thermodynamics/control-volume-balances', 'physics/thermodynamics/phase-transitions'],
  tags: ['steam tables', 'Mollier diagram', 'saturated vapour', 'gas mixture'],
  outline: [
    'Saturated and superheated vapour; tables',
    'T–s and h–s diagrams',
    'Ideal-gas mixtures',
  ],
})
