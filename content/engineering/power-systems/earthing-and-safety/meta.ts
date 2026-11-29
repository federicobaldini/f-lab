import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Earthing and Electrical Safety',
  summary: 'Effects of current on the body, touch voltage, earthing systems and neutral treatment, and protection against direct and indirect contact.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/power-systems/fault-analysis', 'engineering/circuit-theory/electrical-installations'],
  tags: ['earthing', 'touch voltage', 'TN system', 'residual current device', 'electrical safety'],
  outline: [
    'Hazard curves; touch and step voltages',
    'TT, TN, IT systems; neutral earthing',
    'Earthing design for MV/LV',
  ],
})
