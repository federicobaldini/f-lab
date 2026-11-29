import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Emergence, Criticality and Power Laws',
  summary: 'Collective behaviour, critical states, exponential vs power-law distributions, with examples from biology, economics and society.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/complex-systems/stochastic-dynamics', 'physics/statistical-mechanics/ising-model'],
  tags: ['emergence', 'criticality', 'power law', 'scale invariance', 'self-organised criticality'],
  outline: [
    'Phase transitions as emergence',
    'Power laws vs exponentials in data',
    'Case study: a model of a social or economic system',
  ],
})
