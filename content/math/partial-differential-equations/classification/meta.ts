import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Classification of Second-Order PDEs',
  summary: 'Elliptic, parabolic and hyperbolic equations, characteristics and well-posed boundary conditions.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/multivariable-calculus/vector-calculus'],
  tags: ['PDE classification', 'characteristics', 'well-posedness', 'boundary conditions'],
  outline: [
    'Elliptic, parabolic, hyperbolic',
    'Characteristics; first-order equations',
    'Well-posedness; Dirichlet, Neumann, Robin conditions',
  ],
})
