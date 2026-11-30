import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Primes in Arithmetic Progressions',
  summary:
    'Dirichlet’s theorem: every progression a, a + q, a + 2q, … with gcd(a, q) = 1 contains infinitely many primes. Characters of (ℤ/qℤ)ˣ and their orthogonality isolate one residue class; the Euler products of L(s, χ) reduce the theorem to L(1, χ) ≠ 0, proved by a positivity argument for complex χ and by counting r = χ * 1 on the squares for real χ. Ends with equal shares of the classes and Chebyshev’s bias in the race mod 4.',
  level: 'graduate',
  status: 'published',
  order: 9,
  prerequisites: ['math/number-theory/primitive-roots', 'math/number-theory/chebyshev-and-mertens', 'math/complex-analysis/gamma-and-zeta'],
  tags: [
    'Dirichlet theorem',
    'primes in arithmetic progressions',
    'Dirichlet character',
    'character group',
    'orthogonality of characters',
    'principal character',
    'real character',
    'Dirichlet L-function',
    'L(1, χ)',
    'Euler product',
    'prime race',
    'Chebyshev bias',
    'Siegel zero',
    'class number formula',
  ],
  references: [
    {
      authors: 'P. G. L. Dirichlet',
      title: 'Beweis des Satzes, dass jede unbegrenzte arithmetische Progression, deren erstes Glied und Differenz ganze Zahlen ohne gemeinschaftlichen Factor sind, unendlich viele Primzahlen enthält',
      note: 'Abhandlungen der Königlichen Preussischen Akademie der Wissenschaften zu Berlin 1837, 45–81; English translation by R. Stephan, arXiv:0808.1408',
      year: 1837,
    },
    { authors: 'T. M. Apostol', title: 'Introduction to Analytic Number Theory', note: 'Undergraduate Texts in Mathematics, Springer', year: 1976 },
    { authors: 'J.-P. Serre', title: 'A Course in Arithmetic', note: 'Graduate Texts in Mathematics 7, Springer', year: 1973 },
    { authors: 'M. Rubinstein, P. Sarnak', title: 'Chebyshev’s bias', note: 'Experimental Mathematics 3(3), 173–197', year: 1994 },
    { authors: 'A. Granville, G. Martin', title: 'Prime number races', note: 'American Mathematical Monthly 113(1), 1–33; arXiv:math/0408319', year: 2006 },
  ],
})
