import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Harmonic Functions and the Dirichlet Problem",
  summary:
    "Harmonic functions are locally the real parts of holomorphic functions. Mean value property, Poisson integral, Harnack, and the Dirichlet problem.",
  level: 'graduate',
  status: 'planned',
  order: 13,
  prerequisites: ['math/complex-analysis/cauchy-integral-formula'],
  tags: ['complex analysis'],
  outline: [
    "Harmonic conjugates on simply connected domains",
    "Mean value property and its converse; maximum principle",
    "Poisson kernel and the Dirichlet problem on the disc",
    "Harnack’s inequality and principle; Schwarz reflection principle",
    "Visual: solving the Dirichlet problem with draggable boundary data",
  ],
})
