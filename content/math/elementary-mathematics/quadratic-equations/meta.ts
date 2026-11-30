import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quadratic Equations',
  summary:
    'Solving ax² + bx + c = 0 by completing the square, the discriminant and the quadratic formula, Vieta’s relations between roots and coefficients, and equations reducible to quadratics.',
  level: 'introductory',
  status: 'planned',
  order: 9,
  prerequisites: ['math/elementary-mathematics/factorisation', 'math/elementary-mathematics/linear-equations'],
  tags: ['quadratic equation', 'discriminant', 'quadratic formula', 'Vieta formulas', 'completing the square'],
  outline: [
    'Incomplete quadratics; the zero-product property',
    'Completing the square, geometrically and algebraically',
    'The quadratic formula and the sign of the discriminant',
    'Sum and product of roots; factorising the trinomial',
    'Biquadratic and higher-degree equations solvable by factorising or substitution',
  ],
})
