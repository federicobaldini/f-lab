import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Induction and the Natural Numbers',
  summary: 'The Peano axioms, induction and strong induction, recursive definitions and the well-ordering principle.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/foundations/proof-techniques'],
  tags: ['induction', 'Peano axioms', 'well-ordering', 'recursion'],
  outline: [
    'Peano axioms; induction and strong induction',
    'Well-ordering principle and its equivalence with induction',
    'Recursive definitions: sums, products, factorials',
  ],
})
