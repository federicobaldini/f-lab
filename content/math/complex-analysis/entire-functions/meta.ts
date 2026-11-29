import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Entire Functions and Infinite Products",
  summary:
    "Constructing entire functions with prescribed zeros and meromorphic functions with prescribed poles. Order and growth.",
  level: 'graduate',
  status: 'planned',
  order: 15,
  prerequisites: ['math/complex-analysis/residue-theorem', 'math/complex-analysis/maximum-modulus'],
  tags: ['complex analysis'],
  outline: [
    "Infinite products; Weierstrass factorisation theorem",
    "Mittag-Leffler theorem",
    "Order of growth; Jensen’s formula; Hadamard factorisation",
    "Product formula for sin πz",
    "Visual: partial products converging to sin πz in a phase portrait",
  ],
})
