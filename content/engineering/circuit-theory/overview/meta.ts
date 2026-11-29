import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Circuit Theory: An Overview',
  summary: 'How lumped components and two laws model every electrical network, from a single RC to a three-phase grid.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['circuit theory', 'Kirchhoff laws', 'phasor', 'AC power'],
  outline: [
    'Central question: predicting voltages and currents in a network',
    'History: from Ohm and Kirchhoff to Steinmetz’s phasors',
    'Map of the subject',
  ],
})
