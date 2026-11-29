import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Argument Principle and Rouché’s Theorem',
  summary:
    'Counting zeros and poles by winding numbers. Rouché’s theorem locates roots, and Hurwitz’s theorem, the local mapping theorem, the open mapping theorem and the holomorphic inverse function theorem follow.',
  level: 'undergraduate',
  status: 'published',
  order: 9,
  prerequisites: ['math/complex-analysis/residue-theorem'],
  tags: ['argument principle', 'logarithmic derivative', 'winding number', 'Rouché theorem', 'Hurwitz theorem', 'local mapping theorem', 'open mapping theorem', 'inverse function theorem', 'root counting', 'Durand–Kerner', 'Delves–Lyness'],
  references: [
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11, Ch. V §3', year: 1978 },
    { authors: 'L. V. Ahlfors', title: 'Complex Analysis', note: '3rd ed., McGraw-Hill, Ch. 4', year: 1979 },
    { authors: 'I. Glicksberg', title: 'A remark on Rouché’s theorem', note: 'American Mathematical Monthly 83, 186–187', year: 1976 },
    { authors: 'L. M. Delves, J. N. Lyness', title: 'A numerical method for locating the zeros of an analytic function', note: 'Mathematics of Computation 21(100), 543–560', year: 1967 },
  ],
})
