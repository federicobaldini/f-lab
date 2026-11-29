import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Improper Integrals",
  summary:
    "Integrals over unbounded intervals or of unbounded functions. Convergence tests and the real Gamma function.",
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['math/real-analysis/riemann-integral', 'math/real-analysis/series'],
  tags: ['real analysis'],
  outline: [
    "Definitions; absolute and conditional convergence (∫ sin x / x)",
    "Comparison and limit comparison; the p-integrals",
    "Dirichlet and Abel tests",
    "The Gamma function on (0, ∞): convergence, Γ(x+1) = xΓ(x), log-convexity",
    "Visual: truncated integrals converging, with the tail bound",
  ],
})
