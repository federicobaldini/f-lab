import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Power Series and Analytic Functions",
  summary:
    "Power series converge on discs, can be differentiated term by term, and define the elementary functions rigorously.",
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/complex-analysis/complex-functions', 'math/complex-analysis/holomorphy', 'math/real-analysis/series', 'math/real-analysis/uniform-convergence'],
  tags: ['complex analysis'],
  outline: [
    "Absolute and normal convergence; the Weierstrass M-test",
    "Cauchy–Hadamard formula for the radius of convergence",
    "Term-by-term differentiation: power series are holomorphic on their disc",
    "Rigorous definitions of exp, sin, cos; proof that e^{iθ} = cos θ + i sin θ",
    "Behaviour on the boundary circle: Abel’s theorem; examples with every boundary behaviour",
    "Visual: partial sums converging on the disc of convergence and diverging outside it",
  ],
})
