import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Harmonic Functions and the Dirichlet Problem',
  summary:
    'Harmonic functions are locally the real parts of holomorphic functions. Mean value property, maximum principle, the Poisson integral and the Dirichlet problem on the disc, Harnack, Schwarz reflection, and the Poisson kernel as the exit distribution of Brownian motion.',
  level: 'graduate',
  status: 'published',
  order: 13,
  prerequisites: ['math/complex-analysis/cauchy-integral-formula', 'math/complex-analysis/maximum-modulus'],
  tags: ['harmonic function', 'harmonic conjugate', 'mean value property', 'maximum principle', 'Poisson kernel', 'Dirichlet problem', 'harmonic measure', 'Brownian motion', 'walk on spheres', 'Harnack inequality', 'Schwarz reflection principle'],
  references: [
    { authors: 'S. Axler, P. Bourdon, W. Ramey', title: 'Harmonic Function Theory', note: '2nd ed., Springer GTM 137', year: 2001 },
    { authors: 'S. Kakutani', title: 'Two-dimensional Brownian motion and harmonic functions', note: 'Proceedings of the Imperial Academy (Tokyo) 20(10), 706–714', year: 1944 },
    { authors: 'M. E. Muller', title: 'Some continuous Monte Carlo methods for the Dirichlet problem', note: 'Annals of Mathematical Statistics 27(3), 569–589', year: 1956 },
  ],
})
