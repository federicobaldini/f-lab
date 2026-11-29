import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Analytic Continuation and Riemann Surfaces',
  summary:
    'Continuation along paths, its uniqueness, and the monodromy theorem. The Riemann surfaces of log, roots and √((z−a)(z−b)) make multivalued functions single-valued, and natural boundaries mark where continuation stops.',
  level: 'graduate',
  status: 'published',
  order: 14,
  prerequisites: ['math/complex-analysis/power-series', 'math/complex-analysis/laurent-series-and-singularities', 'math/complex-analysis/cauchy-integral-formula'],
  tags: ['analytic continuation', 'function element', 'monodromy theorem', 'Riemann surface', 'branch point', 'covering', 'monodromy group', 'hyperelliptic curve', 'natural boundary', 'numerical stability'],
  references: [
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11, Ch. IX', year: 1978 },
    { authors: 'O. Forster', title: 'Lectures on Riemann Surfaces', note: 'Springer GTM 81, Ch. 1', year: 1981 },
  ],
})
