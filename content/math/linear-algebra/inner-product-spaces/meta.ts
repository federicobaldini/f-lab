import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Inner Products and Orthogonality',
  summary: 'Bilinear forms, inner products and norms, orthonormal bases, Gram–Schmidt, orthogonal projections and orthogonal maps.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['math/linear-algebra/bases-and-dimension'],
  tags: ['inner product', 'orthogonality', 'Gram-Schmidt', 'orthogonal projection', 'orthogonal matrix'],
  outline: [
    'Bilinear and quadratic forms; inner products, norms, Cauchy–Schwarz',
    'Gram–Schmidt; orthogonal complement and projections; Gram matrix',
    'Orthogonal transformations; orientation and cross product',
  ],
})
