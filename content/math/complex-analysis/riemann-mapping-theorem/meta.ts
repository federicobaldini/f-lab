import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Normal Families and the Riemann Mapping Theorem",
  summary:
    "Every simply connected proper subdomain of ℂ is conformally equivalent to the unit disc. The proof goes through Montel’s theorem.",
  level: 'graduate',
  status: 'planned',
  order: 12,
  prerequisites: ['math/complex-analysis/maximum-modulus', 'math/complex-analysis/mobius-transformations', 'math/complex-analysis/argument-principle'],
  tags: ['complex analysis'],
  outline: [
    "Compact convergence; Arzelà–Ascoli; Montel’s theorem",
    "Proof of the Riemann mapping theorem (extremal problem)",
    "Boundary behaviour: statement of Carathéodory’s theorem",
    "Schwarz–Christoffel maps onto polygons",
    "Visual: numerical conformal maps of user-drawn polygons",
  ],
})
