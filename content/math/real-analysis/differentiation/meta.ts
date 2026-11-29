import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Differentiation",
  summary:
    "The derivative as best linear approximation, the mean value theorems, and the surprising regularity of derivatives (Darboux) against the existence of continuous nowhere-differentiable functions.",
  level: 'undergraduate',
  status: 'published',
  order: 6,
  prerequisites: ['math/real-analysis/continuity'],
  tags: ['derivative', 'chain rule', 'mean value theorem', 'Rolle', 'Cauchy mean value theorem', 'Darboux theorem', 'L’Hôpital', 'nowhere differentiable', 'Takagi function', 'Weierstrass function'],
  references: [
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 5', year: 1976 },
    { authors: 'S. Abbott', title: 'Understanding Analysis', note: '2nd ed., Springer UTM, Ch. 5', year: 2015 },
    { authors: 'G. H. Hardy', title: 'Weierstrass’s non-differentiable function', note: 'Transactions of the AMS 17(3), 301–325', year: 1916 },
    { authors: 'R. P. Boas', title: 'Counterexamples to L’Hôpital’s rule', note: 'American Mathematical Monthly 93(8), 644–645', year: 1986 },
  ],
})
