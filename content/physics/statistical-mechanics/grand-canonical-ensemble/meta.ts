import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Grand Canonical Ensemble',
  summary: 'Exchange of particles, the chemical potential, the grand partition function and the law of mass action.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/statistical-mechanics/canonical-ensemble'],
  tags: ['grand canonical ensemble', 'chemical potential', 'fugacity', 'mass action'],
  outline: [
    'Grand partition function',
    'Chemical potential; fluctuations of N',
    'Chemical equilibrium and the law of mass action',
  ],
})
