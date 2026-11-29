import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Magnetism in Matter',
  summary: 'Magnetisation, the H field, susceptibility, and dia-, para- and ferromagnetism.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['physics/electromagnetism/biot-savart-ampere'],
  tags: ['magnetisation', 'H field', 'ferromagnetism', 'hysteresis', 'susceptibility'],
  outline: [
    'Magnetisation and bound currents; H field',
    'Boundary conditions',
    'Dia-, para-, ferromagnetism; hysteresis',
  ],
})
