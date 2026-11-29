import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Normed and Banach Spaces',
  summary: 'Normed spaces, completeness, ℓᵖ and Lᵖ, bounded linear maps and the failure of compactness of the unit ball.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/functional-analysis/topological-spaces', 'math/measure-theory/lebesgue-integral'],
  tags: ['Banach space', 'normed space', 'Lp space', 'bounded operator', 'Riesz lemma'],
  outline: [
    'Normed and Banach spaces; ℓᵖ, C(K), Lᵖ',
    'Bounded linear operators and their norm',
    'Riesz’s lemma: the unit ball is compact only in finite dimension',
  ],
})
