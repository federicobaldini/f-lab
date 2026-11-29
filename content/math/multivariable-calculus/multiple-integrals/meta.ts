import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Multiple Integrals',
  summary: 'Peano–Jordan measure, the Riemann integral on ℝⁿ, reduction to iterated integrals and the change-of-variables formula.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['math/multivariable-calculus/limits-and-continuity', 'math/real-analysis/riemann-integral', 'math/linear-algebra/determinants'],
  tags: ['multiple integral', 'Fubini', 'change of variables', 'polar coordinates', 'Jacobian determinant'],
  outline: [
    'Peano–Jordan measure and the integral on rectangles and normal domains',
    'Reduction formulas; Cavalieri’s principle',
    'Change of variables; polar, cylindrical, spherical coordinates',
  ],
})
