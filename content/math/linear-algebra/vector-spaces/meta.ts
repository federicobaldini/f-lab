import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Vector Spaces and Subspaces',
  summary: 'The axioms of a vector space, subspaces, linear combinations, spans, sums and intersections of subspaces.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/linear-algebra/linear-systems'],
  tags: ['vector space', 'subspace', 'span', 'linear combination'],
  outline: [
    'Axioms and examples (Kⁿ, polynomials, functions)',
    'Subspaces, span, sum and direct sum; row and column spaces',
  ],
})
