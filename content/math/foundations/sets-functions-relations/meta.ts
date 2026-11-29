import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sets, Functions and Relations',
  summary: 'Set operations, functions (injective, surjective, inverse, composition), equivalence relations and orders.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/foundations/propositional-logic'],
  tags: ['set', 'function', 'injective', 'surjective', 'equivalence relation', 'order'],
  outline: [
    'Set operations, power set, Cartesian product',
    'Functions: image, preimage, injectivity, surjectivity, inverse, composition',
    'Equivalence relations and quotients; partial and total orders',
  ],
})
