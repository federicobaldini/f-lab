import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electromagnetic Fields from Power Infrastructure',
  summary: 'Low-frequency fields of lines, cables, substations and transformers, calculation, shielding and exposure limits.',
  level: 'undergraduate',
  status: 'planned',
  order: 12,
  prerequisites: ['engineering/power-systems/line-models', 'physics/electromagnetism/biot-savart-ampere'],
  tags: ['electromagnetic field exposure', 'magnetic field of power lines', 'shielding', 'exposure limits'],
  outline: [
    'Fields of lines and cables',
    'Mitigation and shielding',
    'Measurement and exposure standards',
  ],
})
