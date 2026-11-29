import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Contour Integrals and Cauchy’s Theorem',
  summary:
    'Integration along paths, primitives, the winding number as an integral, the Cauchy–Goursat theorem, and the homology form of Cauchy’s theorem. A live lab integrates along any polygon you draw.',
  level: 'undergraduate',
  status: 'published',
  order: 4,
  prerequisites: ['math/complex-analysis/holomorphy', 'math/real-analysis/riemann-integral'],
  tags: ['contour integral', 'winding number', 'index', 'Cauchy–Goursat', 'Cauchy theorem', 'homology', 'primitive', 'ML inequality', 'quadrature'],
  references: [
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11, Ch. IV', year: 1978 },
    { authors: 'J. D. Dixon', title: 'A brief proof of Cauchy’s integral theorem', note: 'Proceedings of the AMS 29(3), 625–626', year: 1971 },
    { authors: 'E. M. Stein, R. Shakarchi', title: 'Complex Analysis', note: 'Princeton Lectures in Analysis II, Ch. 2', year: 2003 },
    { authors: 'L. N. Trefethen', title: 'Is Gauss quadrature better than Clenshaw–Curtis?', note: 'SIAM Review 50(1), 67–87', year: 2008 },
    { authors: 'L. N. Trefethen', title: 'Approximation Theory and Approximation Practice', note: 'extended ed., SIAM, Ch. 19', year: 2019 },
    { authors: 'L. N. Trefethen, J. A. C. Weideman', title: 'The exponentially convergent trapezoidal rule', note: 'SIAM Review 56(3), 385–458', year: 2014 },
  ],
})
