import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Taylor’s Theorem",
  summary:
    "Polynomial approximation with explicit remainders, and the gap between smooth and analytic functions.",
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['math/real-analysis/differentiation'],
  tags: ['real analysis'],
  outline: [
    "Taylor polynomials; Peano, Lagrange and integral forms of the remainder",
    "Error bounds in practice; Taylor series and their radius of convergence",
    "e^{−1/x²}: smooth, every derivative at 0 vanishes, not analytic (and why ℂ explains it)",
    "Borel’s theorem: every sequence is the sequence of derivatives at 0 of some smooth function (statement)",
    "Visual: Taylor polynomials against the function, with the Lagrange bound drawn as an envelope",
  ],
})
