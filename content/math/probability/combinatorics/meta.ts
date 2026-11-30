import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Counting',
  summary: 'Arrangements, permutations and combinations, with and without repetition, and the binomial coefficients.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/foundations/induction', 'math/elementary-mathematics/algebraic-expressions'],
  tags: ['combinatorics', 'permutation', 'combination', 'binomial coefficient'],
  outline: [
    'Multiplication principle; arrangements and permutations',
    'Combinations; binomial theorem; stars and bars',
  ],
})
