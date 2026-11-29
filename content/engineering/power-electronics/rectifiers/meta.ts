import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Rectifiers',
  summary: 'Single-phase half-wave, full-wave and bridge rectifiers and their output filters.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/power-electronics/power-switches', 'engineering/circuit-theory/sinusoidal-steady-state'],
  tags: ['rectifier', 'bridge rectifier', 'ripple'],
  outline: [
    'Half-wave and full-wave',
    'Bridge; capacitor filter; ripple',
    'Three-phase rectifiers',
  ],
})
