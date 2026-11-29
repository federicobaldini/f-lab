import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Turing Machines and Computability',
  summary: 'Turing machines, the universal machine, the Church–Turing thesis and the undecidability of the halting problem.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/foundations/cardinality'],
  tags: ['Turing machine', 'computability', 'halting problem', 'universal Turing machine'],
  outline: [
    'Turing machines; figure: a machine running on its tape',
    'Universal machine; Church–Turing thesis',
    'Halting problem; uncomputable functions by counting',
  ],
})
