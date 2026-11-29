import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Limits of Functions and Continuity",
  summary:
    "Continuity through ε–δ and through sequences. The intermediate and extreme value theorems, uniform continuity, and how badly discontinuous a function can be.",
  level: 'undergraduate',
  status: 'published',
  order: 5,
  prerequisites: ['math/real-analysis/topology-of-the-line'],
  tags: ['continuity', 'epsilon-delta', 'limit of a function', 'intermediate value theorem', 'extreme value theorem', 'uniform continuity', 'Heine–Cantor', 'Thomae function', 'Baire category theorem', 'discontinuity'],
  references: [
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 4', year: 1976 },
    { authors: 'S. Abbott', title: 'Understanding Analysis', note: '2nd ed., Springer UTM, Ch. 4', year: 2015 },
    { authors: 'J. C. Oxtoby', title: 'Measure and Category', note: '2nd ed., Springer GTM 2', year: 1980 },
  ],
})
