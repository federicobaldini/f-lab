import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Numerical Methods for ODEs',
  summary: 'Euler and Runge–Kutta methods, stability regions and stiffness.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['math/numerical-analysis/interpolation-and-quadrature', 'math/differential-equations/existence-and-uniqueness'],
  tags: ['Euler method', 'Runge-Kutta', 'stiffness', 'stability region'],
  outline: [
    'Explicit and implicit Euler',
    'Runge–Kutta methods; order',
    'Stiffness and stability regions',
  ],
})
