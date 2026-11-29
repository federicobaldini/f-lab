import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Existence and Uniqueness',
  summary: 'The Picard–Lindelöf theorem by the contraction principle, Peano’s theorem, and non-uniqueness without Lipschitz continuity.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/differential-equations/first-order-equations', 'math/multivariable-calculus/metric-spaces'],
  tags: ['Picard-Lindelöf', 'contraction', 'Lipschitz', 'Peano theorem', 'Gronwall'],
  outline: [
    'Banach fixed-point theorem; Picard iteration',
    'Local and global existence; Gronwall’s inequality',
    'Non-uniqueness: y′ = √|y|',
  ],
})
