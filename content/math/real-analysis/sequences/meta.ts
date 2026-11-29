import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Sequences and Limits",
  summary:
    "The ε–N definition of a limit and the theorems that produce limits without knowing them in advance: monotone convergence, Bolzano–Weierstrass, Cauchy.",
  level: 'undergraduate',
  status: 'published',
  order: 2,
  prerequisites: ['math/real-analysis/real-numbers'],
  tags: ['sequences', 'limit', 'epsilon-N', 'monotone convergence', 'Bolzano–Weierstrass', 'limsup', 'liminf', 'Cauchy sequence', 'number e'],
  references: [
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 3', year: 1976 },
    { authors: 'S. Abbott', title: 'Understanding Analysis', note: '2nd ed., Springer UTM, Ch. 2', year: 2015 },
    { authors: 'T. Tao', title: 'Analysis I', note: '3rd ed., Hindustan Book Agency / Springer, Ch. 5–6', year: 2016 },
    { authors: 'J. Propp', title: 'Real Analysis in Reverse', note: 'American Mathematical Monthly 120(5), 392–408', year: 2013 },
  ],
})
