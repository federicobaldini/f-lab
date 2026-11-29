import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Complex Analysis: An Overview',
  summary:
    'Why the Taylor series of the smooth real function 1/(1 + x²) stops at |x| = 1, and how complex differentiability explains it: the history from Bombelli’s cubic to Cauchy and Riemann, the main ideas of the theory, and a map of the modules.',
  level: 'introductory',
  status: 'published',
  order: 0,
  prerequisites: [],
  tags: ['complex analysis', 'history of complex numbers', 'holomorphic function', 'radius of convergence', 'Cauchy integral formula', 'residue'],
  references: [
    { authors: 'P. J. Nahin', title: 'An Imaginary Tale: The Story of √−1', note: 'Princeton University Press', year: 1998 },
    { authors: 'F. Smithies', title: 'Cauchy and the Creation of Complex Function Theory', note: 'Cambridge University Press', year: 1997 },
    { authors: 'U. Bottazzini', title: 'The Higher Calculus: A History of Real and Complex Analysis from Euler to Weierstrass', note: 'transl. W. Van Egmond, Springer', year: 1986 },
  ],
})
