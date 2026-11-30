import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Chebyshev and Mertens',
  summary:
    'How far elementary methods go on the distribution of primes. The central binomial coefficient traps π(x) log x / x between log 2 and log 4 and forces a prime between n and 2n (Erdős’s proof of Bertrand’s postulate); Mertens’ theorems give Σ log p/p = log x + O(1), Σ 1/p = log log x + M + O(1/log x) and ∏(1 − 1/p) ~ e^{−γ}/log x.',
  level: 'graduate',
  status: 'published',
  order: 8,
  prerequisites: ['math/number-theory/arithmetic-functions', 'math/real-analysis/series'],
  tags: [
    'prime-counting function',
    'Chebyshev functions',
    'Chebyshev bounds',
    'central binomial coefficient',
    'Legendre formula',
    'Bertrand postulate',
    'Mertens theorems',
    'sum of reciprocals of primes',
    'Meissel–Mertens constant',
    'partial summation',
    'sieve heuristic',
    'Euler–Mascheroni constant',
  ],
  references: [
    { authors: 'P. L. Chebyshev', title: 'Mémoire sur les nombres premiers', note: 'Journal de mathématiques pures et appliquées (1) 17, 366–390', year: 1852 },
    { authors: 'F. Mertens', title: 'Ein Beitrag zur analytischen Zahlentheorie', note: 'Journal für die reine und angewandte Mathematik 78, 46–62', year: 1874 },
    { authors: 'P. Erdős', title: 'Beweis eines Satzes von Tschebyschef', note: 'Acta Litterarum ac Scientiarum (Szeged) 5, 194–198', year: 1932 },
    { authors: 'M. Aigner, G. M. Ziegler', title: 'Proofs from THE BOOK', note: '6th ed., Springer; Chapter 2, Bertrand’s postulate', year: 2018 },
    { authors: 'T. M. Apostol', title: 'Introduction to Analytic Number Theory', note: 'Undergraduate Texts in Mathematics, Springer; Chapter 4, Some Elementary Theorems on the Distribution of Prime Numbers', year: 1976 },
    { authors: 'G. H. Hardy, E. M. Wright', title: 'An Introduction to the Theory of Numbers', note: '6th ed., revised by D. R. Heath-Brown and J. H. Silverman, Oxford University Press; Chapter 22, The Series of Primes (3)', year: 2008 },
    { authors: 'A. Selberg', title: 'An elementary proof of the prime-number theorem', note: 'Annals of Mathematics 50(2), 305–313', year: 1949 },
    { authors: 'P. Erdős', title: 'On a new method in elementary number theory which leads to an elementary proof of the prime number theorem', note: 'Proceedings of the National Academy of Sciences USA 35(7), 374–384', year: 1949 },
    { authors: 'G. Robin', title: 'Sur l’ordre maximum de la fonction somme des diviseurs', note: 'Séminaire de théorie des nombres, Paris 1981–82, Progress in Mathematics 38, 233–244', year: 1983 },
    { authors: 'N. H. Bingham', title: 'The life, work and legacy of P. L. Chebyshev', note: 'arXiv:2111.12551', year: 2021 },
  ],
})
