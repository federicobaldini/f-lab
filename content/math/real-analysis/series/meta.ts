import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Series",
  summary:
    "Infinite sums as limits of partial sums. Convergence tests, absolute versus conditional convergence, and Riemann’s theorem that rearranging a conditionally convergent series can give any sum.",
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/real-analysis/sequences'],
  tags: ['real analysis'],
  outline: [
    "Convergence, the Cauchy criterion, geometric and harmonic series",
    "Tests for non-negative series: comparison, condensation, ratio, root",
    "Alternating series and error bounds",
    "Absolute convergence and Dirichlet’s rearrangement theorem",
    "Riemann’s rearrangement theorem",
    "Visual: rearranging the alternating harmonic series toward any target",
  ],
})
