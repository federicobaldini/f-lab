import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Complex Field',
  summary:
    'ℂ built from ℝ², the geometry of its operations (multiplication is a rotation followed by a scaling), polar form, n-th roots, and the Riemann sphere.',
  level: 'undergraduate',
  status: 'published',
  order: 1,
  prerequisites: ['math/real-analysis/real-numbers', 'math/elementary-geometry/trigonometry'],
  tags: ['complex numbers', 'polar form', 'roots of unity', 'Riemann sphere', 'stereographic projection'],
  references: [
    { authors: 'L. V. Ahlfors', title: 'Complex Analysis', note: '3rd ed., McGraw-Hill, Ch. 1', year: 1979 },
    { authors: 'T. Needham', title: 'Visual Complex Analysis', note: '25th anniversary ed., Oxford University Press, Ch. 1', year: 2023 },
    { authors: 'R. Remmert', title: 'Theory of Complex Functions', note: 'Springer GTM 122, Ch. 0–2', year: 1991 },
  ],
})
