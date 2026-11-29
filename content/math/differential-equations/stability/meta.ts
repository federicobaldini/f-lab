import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Equilibria and Stability',
  summary: 'Lyapunov stability, linearisation, Lyapunov functions and the Hartman–Grobman picture near hyperbolic equilibria.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['math/differential-equations/linear-systems', 'math/multivariable-calculus/differential'],
  tags: ['stability', 'Lyapunov function', 'linearisation', 'equilibrium', 'Hartman-Grobman'],
  outline: [
    'Stability and asymptotic stability',
    'Linearisation; Hartman–Grobman (statement)',
    'Lyapunov functions; the damped pendulum',
  ],
})
