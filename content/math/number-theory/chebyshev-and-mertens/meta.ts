import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Chebyshev and Mertens',
  summary: 'How far elementary methods go on the distribution of primes: π(x) has order x/log x, Bertrand’s postulate, and Mertens’ three theorems.',
  level: 'graduate',
  status: 'planned',
  order: 8,
  prerequisites: ['math/number-theory/arithmetic-functions', 'math/real-analysis/series'],
  tags: ['prime counting function', 'Chebyshev functions', 'Chebyshev bounds', 'Bertrand postulate', 'Mertens theorems', 'sum of reciprocals of primes'],
  outline: [
    'Chebyshev functions θ and ψ, and their relation to π(x)',
    'Upper and lower bounds of order x/log x from the central binomial coefficient',
    'Bertrand’s postulate (Erdős’s proof)',
    'Mertens: Σ log p / p = log x + O(1), Σ 1/p = log log x + M + o(1), and the product ∏(1 − 1/p)',
    'Figure: π(x), x/log x and li(x) on a log scale; what the elementary bounds can and cannot show; link to the prime number theorem in the Gamma and zeta module',
  ],
})
