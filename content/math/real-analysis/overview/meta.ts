import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Real Analysis: An Overview',
  summary:
    'Why calculus needed a theory of limits, told through the square wave whose smooth Fourier sums converge to a jump: the history from Leibniz to Dedekind and Weierstrass, the main ideas from completeness to uniform convergence, and a map of the modules.',
  level: 'introductory',
  status: 'published',
  order: 0,
  prerequisites: [],
  tags: ['real analysis', 'history of analysis', 'completeness', 'limit', 'uniform convergence', 'Fourier series', 'Gibbs phenomenon'],
  references: [
    { authors: 'U. Bottazzini', title: 'The Higher Calculus: A History of Real and Complex Analysis from Euler to Weierstrass', note: 'transl. W. Van Egmond, Springer', year: 1986 },
    { authors: 'D. M. Bressoud', title: 'A Radical Approach to Real Analysis', note: '2nd ed., Mathematical Association of America', year: 2007 },
  ],
})
