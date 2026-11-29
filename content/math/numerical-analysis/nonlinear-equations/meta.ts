import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Nonlinear Equations',
  summary: 'Bisection, fixed-point iteration, Newton and secant methods, and their convergence orders.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/numerical-analysis/floating-point', 'math/real-analysis/continuity'],
  tags: ['bisection', 'Newton method', 'fixed-point iteration', 'convergence order'],
  outline: [
    'Bisection and its guarantees',
    'Fixed-point iteration; contraction',
    'Newton and secant; quadratic convergence; figure: Newton basins',
  ],
})
