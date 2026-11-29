import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Differentiation",
  summary:
    "The derivative as best linear approximation, the mean value theorems, and the surprising regularity of derivatives (Darboux) against the existence of continuous nowhere-differentiable functions.",
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['math/real-analysis/continuity'],
  tags: ['real analysis'],
  outline: [
    "Derivative, chain rule, inverse function rule",
    "Fermat, Rolle, Lagrange and Cauchy mean value theorems; monotonicity",
    "Darboux’s theorem: derivatives have the intermediate value property",
    "L’Hôpital’s rule with full hypotheses and a counterexample when they fail",
    "Weierstrass’ continuous nowhere-differentiable function",
    "Visual: zooming into a differentiable function (it straightens) and into Weierstrass’ (it never does)",
  ],
})
