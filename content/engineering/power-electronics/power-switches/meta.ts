import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Power Semiconductor Switches',
  summary: 'Power diodes, MOSFETs and IGBTs, switching and conduction losses.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/electronics/mosfet', 'engineering/electronics/diodes'],
  tags: ['power MOSFET', 'IGBT', 'switching losses', 'power diode'],
  outline: [
    'Ideal vs real switches',
    'Power diodes, MOSFETs, IGBTs',
    'Conduction and switching losses',
  ],
})
