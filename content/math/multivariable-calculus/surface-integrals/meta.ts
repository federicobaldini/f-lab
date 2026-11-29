import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Surfaces and Surface Integrals',
  summary: 'Parametrised surfaces, normal and area element, orientation, flux integrals and surfaces with boundary.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['math/multivariable-calculus/multiple-integrals', 'math/multivariable-calculus/curves-and-line-integrals'],
  tags: ['surface', 'surface integral', 'flux', 'orientation', 'area'],
  outline: [
    'Regular surfaces; tangent plane and normal; area',
    'Scalar surface integrals; flux of a vector field',
    'Orientation and induced orientation of the boundary',
  ],
})
