import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Components and Kirchhoff’s Laws',
  summary: 'Lumped circuits, resistors, capacitors, inductors, sources and controlled sources, n-ports and power.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/electromagnetism/electric-current'],
  tags: ['Kirchhoff laws', 'resistor', 'capacitor', 'inductor', 'controlled source', 'two-port'],
  outline: [
    'Lumped circuits; Kirchhoff’s laws; power',
    'Components and their laws; series, parallel, star–delta',
    'Controlled sources; coupled inductors; two-ports',
  ],
})
