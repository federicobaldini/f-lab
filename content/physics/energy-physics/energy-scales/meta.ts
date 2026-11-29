import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Energy Scales and Conversion',
  summary: 'Units and orders of magnitude, conversion between forms of energy and the thermodynamic limits on it.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/thermodynamics/second-law'],
  tags: ['energy units', 'energy conversion', 'efficiency', 'heat pump'],
  outline: [
    'Units, scales and per-capita numbers',
    'Conversion chains; heat engines, refrigerators, heat pumps',
    'Electromagnetic storage, transmission and motors',
  ],
})
