import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Green, Stokes and Gauss',
  summary: 'The divergence theorem and Stokes’ theorem as higher-dimensional fundamental theorems of calculus.',
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['math/multivariable-calculus/surface-integrals', 'math/multivariable-calculus/conservative-fields', 'math/multivariable-calculus/vector-calculus'],
  tags: ['Green theorem', 'Stokes theorem', 'divergence theorem', 'Gauss theorem'],
  outline: [
    'Green’s theorem in the plane',
    'Stokes’ (curl) theorem',
    'Gauss’ divergence theorem; physical readings (flux, circulation)',
  ],
})
