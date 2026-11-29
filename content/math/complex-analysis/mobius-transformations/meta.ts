import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Möbius Transformations and Conformal Maps",
  summary:
    "Möbius transformations are the automorphisms of the Riemann sphere. They map circles to circles, are classified by their fixed points, and give the standard conformal maps between domains.",
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['math/complex-analysis/holomorphy', 'math/complex-analysis/complex-numbers'],
  tags: ['complex analysis'],
  outline: [
    "PGL(2, ℂ) acting on ℂ̂; cross-ratio and its invariance",
    "Circles and lines; symmetry with respect to a circle",
    "Classification: elliptic, parabolic, hyperbolic, loxodromic (via trace)",
    "Standard maps: half-plane ↔ disc, strips, sectors, lunes",
    "Visual: composing generators and watching circle families transform",
  ],
})
