import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Taylor’s Theorem",
  summary:
    "Polynomial approximation with explicit remainders, and the gap between smooth and analytic functions.",
  level: 'undergraduate',
  status: 'published',
  order: 7,
  prerequisites: ['math/real-analysis/differentiation'],
  tags: ['Taylor polynomial', 'Taylor series', 'Peano remainder', 'Lagrange remainder', 'analytic function', 'smooth non-analytic', 'radius of convergence', 'Borel lemma'],
  references: [
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 5', year: 1976 },
  ],
})
