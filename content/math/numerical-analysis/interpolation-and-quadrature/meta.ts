import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Interpolation and Quadrature',
  summary: 'Polynomial interpolation and Runge’s phenomenon, splines, and Newton–Cotes and Gaussian quadrature.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/numerical-analysis/floating-point', 'math/real-analysis/riemann-integral'],
  tags: ['interpolation', 'spline', 'quadrature', 'Runge phenomenon', 'Gaussian quadrature'],
  outline: [
    'Lagrange interpolation; Runge; Chebyshev nodes',
    'Splines',
    'Trapezoid, Simpson, Gauss',
  ],
})
