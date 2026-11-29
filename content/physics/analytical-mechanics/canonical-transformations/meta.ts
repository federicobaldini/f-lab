import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Canonical Transformations',
  summary: 'Transformations preserving Hamilton’s equations, generating functions and the Hamilton–Jacobi equation.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['physics/analytical-mechanics/hamiltonian-mechanics'],
  tags: ['canonical transformation', 'generating function', 'Hamilton-Jacobi', 'symplectic'],
  outline: [
    'Symplectic structure; canonical transformations',
    'Generating functions',
    'Hamilton–Jacobi equation',
  ],
})
