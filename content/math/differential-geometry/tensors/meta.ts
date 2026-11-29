import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Tensors and Tensor Fields',
  summary: 'Dual spaces, covectors, tensors, index notation, contraction and the transformation law.',
  level: 'graduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/differential-geometry/manifolds', 'math/linear-algebra/linear-maps'],
  tags: ['tensor', 'covector', 'index notation', 'Einstein summation', 'contraction'],
  outline: [
    'Dual space and covectors',
    'Tensor products; components and transformation laws',
    'Contraction, symmetrisation; tensor fields',
  ],
})
