import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Inverters',
  summary: 'Single- and three-phase inverters and sinusoidal PWM.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/power-electronics/dc-dc-converters', 'engineering/circuit-theory/three-phase'],
  tags: ['inverter', 'sinusoidal PWM', 'H-bridge', 'three-phase inverter'],
  outline: [
    'H-bridge; square-wave and PWM',
    'Three-phase inverter; space-vector outlook',
  ],
})
