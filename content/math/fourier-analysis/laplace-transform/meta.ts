import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Laplace Transform',
  summary: 'The Laplace transform, its region of convergence, inversion, and its use to solve linear ODEs and define transfer functions.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/fourier-analysis/fourier-transform', 'math/differential-equations/constant-coefficients', 'math/complex-analysis/residue-theorem'],
  tags: ['Laplace transform', 'transfer function', 'inverse Laplace', 'region of convergence'],
  outline: [
    'Definition, abscissa of convergence, properties',
    'Inversion via partial fractions and residues',
    'Solving linear ODEs; initial and final value theorems',
  ],
})
