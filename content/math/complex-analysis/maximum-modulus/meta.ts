import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Maximum Modulus and the Schwarz Lemma',
  summary:
    'A holomorphic function has no interior maximum of its modulus (three proofs). The Schwarz lemma determines the automorphisms of the disc and makes holomorphic self-maps contractions of the hyperbolic metric. Three lines and Phragmén–Lindelöf extend the principle to strips.',
  level: 'undergraduate',
  status: 'published',
  order: 10,
  prerequisites: ['math/complex-analysis/cauchy-integral-formula', 'math/complex-analysis/argument-principle'],
  tags: ['maximum modulus principle', 'minimum modulus', 'Parseval', 'Schwarz lemma', 'Schwarz–Pick', 'hyperbolic metric', 'Poincaré disc', 'disc automorphisms', 'Blaschke product', 'three lines theorem', 'three circles theorem', 'Phragmén–Lindelöf'],
  references: [
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11, Ch. VI', year: 1978 },
  ],
})
