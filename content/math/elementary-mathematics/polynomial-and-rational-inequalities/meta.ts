import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quadratic, Polynomial and Rational Inequalities',
  summary:
    'Solving inequalities of degree two and higher, and fractional inequalities, by studying the sign of each factor; the parabola as a picture of the quadratic case.',
  level: 'introductory',
  status: 'planned',
  order: 10,
  prerequisites: ['math/elementary-mathematics/linear-inequalities', 'math/elementary-mathematics/quadratic-equations'],
  tags: ['quadratic inequality', 'sign study', 'rational inequality', 'parabola'],
  outline: [
    'Sign of ax² + bx + c from the discriminant and the parabola',
    'Higher-degree inequalities by factorisation and a sign table',
    'Fractional inequalities: domain, never multiply by an unknown sign',
    'Systems of inequalities',
  ],
})
