import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Law of Large Numbers and the Central Limit Theorem',
  summary: 'Modes of convergence, the weak law of large numbers and the central limit theorem.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['math/probability/random-vectors'],
  tags: ['law of large numbers', 'central limit theorem', 'convergence in distribution'],
  outline: [
    'Convergence in probability and in distribution',
    'Weak law of large numbers via Chebyshev',
    'Central limit theorem; figure: histograms of sums converging to the Gaussian',
  ],
})
