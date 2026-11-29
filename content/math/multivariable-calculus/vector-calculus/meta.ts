import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Gradient, Divergence and Curl',
  summary: 'The differential operators of vector calculus, their identities and their meaning as flux and circulation densities.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['math/multivariable-calculus/differential'],
  tags: ['gradient', 'divergence', 'curl', 'nabla', 'Laplacian'],
  outline: [
    'Definitions and identities (curl grad = 0, div curl = 0)',
    'Divergence as flux density, curl as circulation density',
    'Expressions in cylindrical and spherical coordinates',
  ],
})
