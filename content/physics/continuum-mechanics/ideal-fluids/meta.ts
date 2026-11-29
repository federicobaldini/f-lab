import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Ideal Fluids and Bernoulli',
  summary: 'Euler’s equation for inviscid flow, Bernoulli’s theorem and irrotational flow.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['physics/continuum-mechanics/stress'],
  tags: ['Euler equation', 'Bernoulli theorem', 'inviscid flow', 'irrotational flow'],
  outline: [
    'Euler’s equation',
    'Bernoulli for steady and unsteady irrotational flow',
    'Applications: Venturi, Torricelli',
  ],
})
