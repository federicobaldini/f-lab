import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Sequences and Series of Functions",
  summary:
    "Pointwise versus uniform convergence, and when limits may be exchanged with continuity, integrals and derivatives.",
  level: 'undergraduate',
  status: 'published',
  order: 9,
  prerequisites: ['math/real-analysis/series', 'math/real-analysis/continuity'],
  tags: ['uniform convergence', 'pointwise convergence', 'sup norm', 'Weierstrass M-test', 'Dini theorem', 'power series', 'term-by-term differentiation', 'exchange of limits'],
  references: [
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 7', year: 1976 },
    { authors: 'S. Abbott', title: 'Understanding Analysis', note: '2nd ed., Springer UTM, Ch. 6', year: 2015 },
  ],
})
