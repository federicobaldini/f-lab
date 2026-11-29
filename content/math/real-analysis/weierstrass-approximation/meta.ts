import { defineModule } from '@/registry/types'

export default defineModule({
  title: "The Weierstrass Approximation Theorem",
  summary:
    "Every continuous function on a closed interval is a uniform limit of polynomials. Proved constructively with Bernstein polynomials, and placed in the context of Stone–Weierstrass.",
  level: 'graduate',
  status: 'planned',
  order: 10,
  prerequisites: ['math/real-analysis/uniform-convergence'],
  tags: ['real analysis'],
  outline: [
    "Bernstein polynomials and their probabilistic interpretation",
    "Proof of uniform convergence with a quantitative modulus-of-continuity bound",
    "Stone–Weierstrass theorem (statement) and trigonometric polynomials",
    "Best approximation and Chebyshev alternation (statement)",
    "Visual: Bernstein approximants of a user-drawn continuous function",
  ],
})
