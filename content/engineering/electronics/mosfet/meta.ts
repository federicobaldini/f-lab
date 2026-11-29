import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'MOS Transistors and Planar Technology',
  summary: 'MOSFET operation, planar silicon and CMOS technology, JFET and MESFET.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/electronics/diodes'],
  tags: ['MOSFET', 'CMOS technology', 'JFET', 'planar process'],
  outline: [
    'MOS capacitor and MOSFET regions',
    'Planar silicon and CMOS fabrication',
    'JFET and MESFET',
  ],
})
