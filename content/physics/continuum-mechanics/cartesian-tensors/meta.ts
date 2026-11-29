import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cartesian Tensors',
  summary: 'Tensors under rotations, index notation, Kronecker delta and Levi-Civita symbol, contraction and the quotient theorem.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/linear-algebra/spectral-theorem', 'math/multivariable-calculus/vector-calculus'],
  tags: ['Cartesian tensor', 'Levi-Civita symbol', 'Kronecker delta', 'index notation'],
  outline: [
    'Transformation laws; rank-k tensors',
    'δᵢⱼ, εᵢⱼₖ and the ε–δ identity',
    'Contraction and quotient theorems',
  ],
})
