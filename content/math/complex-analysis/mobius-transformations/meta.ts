import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Möbius Transformations and Conformal Maps',
  summary:
    'Möbius transformations are the automorphisms of the Riemann sphere. They map circles to circles, preserve the cross-ratio, are classified by the trace into elliptic, parabolic, hyperbolic and loxodromic, and give the standard conformal maps between domains.',
  level: 'undergraduate',
  status: 'published',
  order: 11,
  prerequisites: ['math/complex-analysis/holomorphy', 'math/complex-analysis/complex-numbers', 'math/complex-analysis/maximum-modulus'],
  tags: ['Möbius transformation', 'PSL(2,C)', 'Riemann sphere', 'cross-ratio', 'generalized circle', 'symmetry principle', 'fixed points', 'trace classification', 'Steiner circles', 'Cayley transform', 'conformal map', 'Kleinian groups'],
  references: [
    { authors: 'T. Needham', title: 'Visual Complex Analysis', note: 'Clarendon Press, Oxford, Ch. 3', year: 1997 },
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11, Ch. III §3', year: 1978 },
    { authors: 'D. Mumford, C. Series, D. Wright', title: 'Indra’s Pearls: The Vision of Felix Klein', note: 'Cambridge University Press', year: 2002 },
  ],
})
