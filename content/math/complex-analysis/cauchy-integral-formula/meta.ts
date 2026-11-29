import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cauchy’s Integral Formula and Its Consequences',
  summary:
    'A holomorphic function is determined inside a disc by its values on the boundary. Consequences: it is infinitely differentiable and analytic, it obeys the Cauchy estimates, Liouville’s theorem and the identity theorem, and the general homology form of Cauchy’s theorem follows.',
  level: 'undergraduate',
  status: 'published',
  order: 6,
  prerequisites: ['math/complex-analysis/contour-integrals', 'math/complex-analysis/power-series'],
  tags: ['Cauchy integral formula', 'mean value property', 'analytic', 'Taylor series', 'Cauchy estimates', 'Liouville theorem', 'fundamental theorem of algebra', 'Morera theorem', 'Weierstrass convergence theorem', 'identity theorem', 'Dixon proof', 'trapezoidal rule', 'aliasing'],
  references: [
    { authors: 'L. V. Ahlfors', title: 'Complex Analysis', note: '3rd ed., McGraw-Hill, Ch. 4', year: 1979 },
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11, Ch. IV', year: 1978 },
    { authors: 'J. D. Dixon', title: 'A brief proof of Cauchy’s integral theorem', note: 'Proceedings of the AMS 29(3), 625–626', year: 1971 },
    { authors: 'L. N. Trefethen, J. A. C. Weideman', title: 'The exponentially convergent trapezoidal rule', note: 'SIAM Review 56(3), 385–458', year: 2014 },
  ],
})
