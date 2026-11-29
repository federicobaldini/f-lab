import { defineModule } from '@/registry/types'

export default defineModule({
  title: "The Riemann Integral",
  summary:
    "Integration by upper and lower Darboux sums, which functions are integrable, and the fundamental theorem of calculus in its sharp forms.",
  level: 'undergraduate',
  status: 'published',
  order: 8,
  prerequisites: ['math/real-analysis/continuity'],
  tags: ['Riemann integral', 'Darboux sums', 'integrability', 'Lebesgue criterion', 'measure zero', 'fundamental theorem of calculus', 'integral test', 'Thomae function', 'Cantor set'],
  references: [
    { authors: 'S. Abbott', title: 'Understanding Analysis', note: '2nd ed., Springer UTM, Ch. 7', year: 2015 },
  ],
})
