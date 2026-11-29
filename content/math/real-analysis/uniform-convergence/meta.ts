import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Sequences and Series of Functions",
  summary:
    "Pointwise versus uniform convergence, and when limits may be exchanged with continuity, integrals and derivatives.",
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['math/real-analysis/series', 'math/real-analysis/continuity'],
  tags: ['real analysis'],
  outline: [
    "Pointwise and uniform convergence; the sup norm; uniform Cauchy criterion",
    "Uniform limits of continuous functions are continuous; exchange with integrals and derivatives",
    "Weierstrass M-test; Dini’s theorem",
    "Counterexamples: xⁿ on [0,1], moving bumps, Σ sin(nx)/n",
    "Visual: the sup-distance ‖fₙ − f‖∞ shrinking, or not",
  ],
})
