import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Transmission Line Models',
  summary: 'Line parameters, telegrapher equations, π and long-line models, and the power that a line can carry.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/circuit-theory/ac-power', 'engineering/electromagnetic-engineering/transmission-lines'],
  tags: ['transmission line', 'line parameters', 'pi model', 'surge impedance loading'],
  outline: [
    'Resistance, inductance, capacitance of lines',
    'Short, medium and long lines',
    'Power transfer and voltage profile',
  ],
})
