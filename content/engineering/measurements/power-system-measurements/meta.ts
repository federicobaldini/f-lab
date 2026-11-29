import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Measurements on Machines and Power Systems',
  summary: 'Tests on transformers and machines, power-quality and partial-discharge measurements, earthing measurements and EMC.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/measurements/instrument-transformers', 'engineering/electrical-machines/transformers'],
  tags: ['partial discharge', 'earth resistance', 'machine testing', 'EMC'],
  outline: [
    'No-load and short-circuit tests; efficiency',
    'Power quality; partial discharges',
    'Earth resistance; fault-loop impedance; EMC',
  ],
})
