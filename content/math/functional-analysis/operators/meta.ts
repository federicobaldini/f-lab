import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Operators on Hilbert Space',
  summary: 'Adjoints, self-adjoint, unitary and projection operators, and unbounded operators such as d/dx.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/functional-analysis/hilbert-spaces'],
  tags: ['adjoint', 'self-adjoint operator', 'unitary operator', 'unbounded operator', 'projection'],
  outline: [
    'Adjoint; self-adjoint, unitary, normal, projection operators',
    'Compact operators',
    'Unbounded operators: domains, d/dx and multiplication by x',
  ],
})
