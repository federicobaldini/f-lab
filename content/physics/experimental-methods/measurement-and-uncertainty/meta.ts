import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Measurement and Uncertainty',
  summary: 'Instruments and calibration, random and systematic errors, precision and accuracy, and reporting results.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/classical-mechanics/units-and-vectors'],
  tags: ['measurement', 'uncertainty', 'systematic error', 'precision', 'accuracy'],
  outline: [
    'Instrument characteristics; calibration',
    'Random vs systematic effects; precision vs accuracy',
    'Significant figures; lab reports and oral presentation of results',
  ],
})
