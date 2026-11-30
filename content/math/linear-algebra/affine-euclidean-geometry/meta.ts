import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Lines, Planes and Euclidean Geometry',
  summary: 'Affine and Euclidean subspaces of ℝ³ in Cartesian and parametric form: parallelism, orthogonality, angles and distances.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['math/linear-algebra/linear-maps', 'math/linear-algebra/inner-product-spaces', 'math/elementary-geometry/coordinate-geometry'],
  tags: ['affine space', 'line', 'plane', 'distance', 'parallelism'],
  outline: [
    'Cartesian and parametric equations; converting between them',
    'Parallelism, orthogonality, angles between lines and planes',
    'Distances point–line, point–plane, line–line',
  ],
})
