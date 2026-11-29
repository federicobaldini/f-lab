import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Entire Functions and Infinite Products',
  summary:
    'Constructing entire functions with prescribed zeros (Weierstrass) and meromorphic functions with prescribed poles (Mittag-Leffler). The product for sin πz, Jensen’s formula, order of growth and Hadamard factorisation.',
  level: 'graduate',
  status: 'published',
  order: 15,
  prerequisites: ['math/complex-analysis/residue-theorem', 'math/complex-analysis/maximum-modulus', 'math/complex-analysis/harmonic-functions'],
  tags: ['infinite product', 'Weierstrass factorisation', 'elementary factors', 'sine product', 'Wallis product', 'Mittag-Leffler theorem', 'Jensen formula', 'order of growth', 'Hadamard factorisation', 'counting zeros'],
  references: [
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11', year: 1978 },
    { authors: 'E. M. Stein, R. Shakarchi', title: 'Complex Analysis', note: 'Princeton Lectures in Analysis II, Princeton University Press', year: 2003 },
  ],
})
