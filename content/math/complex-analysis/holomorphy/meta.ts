import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Complex Differentiability',
  summary:
    'The complex derivative, the Cauchy–Riemann equations as ℂ-linearity of the real derivative, Wirtinger calculus, and why holomorphic maps preserve angles. Pathological counterexamples mark the limits of the theory.',
  level: 'undergraduate',
  status: 'published',
  order: 3,
  prerequisites: ['math/complex-analysis/complex-functions', 'math/real-analysis/differentiation'],
  tags: ['holomorphic', 'Cauchy–Riemann', 'Wirtinger derivatives', 'conformal', 'amplitwist', 'Beltrami coefficient', 'Looman–Menchoff', 'harmonic'],
  references: [
    { authors: 'L. V. Ahlfors', title: 'Complex Analysis', note: '3rd ed., McGraw-Hill, Ch. 2 §1 and Ch. 3 §2', year: 1979 },
    { authors: 'T. Needham', title: 'Visual Complex Analysis', note: '25th anniversary ed., Oxford University Press, Ch. 4', year: 2023 },
    { authors: 'J. D. Gray, S. A. Morris', title: 'When is a function that satisfies the Cauchy–Riemann equations analytic?', note: 'American Mathematical Monthly 85(4), 246–256', year: 1978 },
    { authors: 'L. V. Ahlfors', title: 'Lectures on Quasiconformal Mappings', note: '2nd ed., AMS University Lecture Series 38', year: 2006 },
  ],
})
