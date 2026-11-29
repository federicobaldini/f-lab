import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quadratic Reciprocity',
  summary: 'Which numbers are squares modulo p: Euler’s criterion, Gauss’s lemma, and the law of quadratic reciprocity by Eisenstein’s lattice-point count.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/number-theory/primitive-roots'],
  tags: ['quadratic residue', 'Legendre symbol', 'Euler criterion', 'Gauss lemma', 'quadratic reciprocity', 'Jacobi symbol'],
  outline: [
    'Quadratic residues; exactly (p − 1)/2 of them; Euler’s criterion via a primitive root',
    'Legendre symbol, multiplicativity, the supplements for −1 and 2',
    'Gauss’s lemma and Eisenstein’s lemma',
    'Reciprocity by counting lattice points under the diagonal of the (p/2) × (q/2) rectangle; figure: the rectangle with both triangles counted',
    'Jacobi symbol and the fast algorithm for (a/p); sums of two squares as an application',
  ],
})
