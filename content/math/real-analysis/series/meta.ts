import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Series",
  summary:
    "Infinite sums as limits of partial sums. Convergence tests, absolute versus conditional convergence, and Riemann’s theorem that rearranging a conditionally convergent series can give any sum.",
  level: 'undergraduate',
  status: 'published',
  order: 3,
  prerequisites: ['math/real-analysis/sequences'],
  tags: ['series', 'convergence tests', 'Cauchy condensation', 'p-series', 'root test', 'ratio test', 'alternating series', 'absolute convergence', 'rearrangement', 'Riemann rearrangement theorem'],
  references: [
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 3', year: 1976 },
    { authors: 'K. Knopp', title: 'Theory and Application of Infinite Series', note: 'Blackie / Dover', year: 1951 },
    { authors: 'S. Abbott', title: 'Understanding Analysis', note: '2nd ed., Springer UTM, Ch. 2', year: 2015 },
    { authors: 'P. Rosenthal', title: 'The remarkable theorem of Lévy and Steinitz', note: 'American Mathematical Monthly 94(4), 342–351', year: 1987 },
  ],
})
