import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Cauchy’s Integral Formula and Its Consequences",
  summary:
    "A holomorphic function is determined inside a disc by its values on the boundary. Consequences: it is infinitely differentiable, it is analytic, and it satisfies rigid estimates.",
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['math/complex-analysis/contour-integrals', 'math/complex-analysis/power-series'],
  tags: ['complex analysis'],
  outline: [
    "Cauchy integral formula for discs and for null-homologous cycles",
    "Holomorphic ⇒ analytic; radius of convergence = distance to the boundary",
    "Cauchy estimates, Liouville’s theorem, fundamental theorem of algebra",
    "Morera’s theorem; uniform limits of holomorphic functions (Weierstrass)",
    "Identity theorem and isolated zeros",
    "Visual: reconstructing f(a) from boundary values; moving a and watching the kernel",
  ],
})
