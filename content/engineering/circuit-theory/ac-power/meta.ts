import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'AC Power',
  summary: 'Instantaneous, active, reactive, apparent and complex power, conservation and power-factor correction.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/circuit-theory/sinusoidal-steady-state'],
  tags: ['active power', 'reactive power', 'power factor', 'complex power'],
  outline: [
    'Power quantities and their conservation (Boucherot)',
    'Power-factor correction',
  ],
})
