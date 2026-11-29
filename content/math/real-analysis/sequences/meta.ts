import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Sequences and Limits",
  summary:
    "The ε–N definition of a limit and the theorems that produce limits without knowing them in advance: monotone convergence, Bolzano–Weierstrass, Cauchy.",
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/real-analysis/real-numbers'],
  tags: ['real analysis'],
  outline: [
    "ε–N convergence and the algebra of limits",
    "Monotone convergence theorem; the number e",
    "Subsequences and Bolzano–Weierstrass",
    "limsup and liminf",
    "Cauchy sequences and completeness",
    "Visual: the ε-band and the tail envelopes",
  ],
})
