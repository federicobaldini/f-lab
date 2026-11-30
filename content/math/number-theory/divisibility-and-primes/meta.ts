import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Divisibility and Primes',
  summary:
    'Why factorisation into primes is unique: the division theorem, the Euclidean algorithm and its Fibonacci worst case, Bézout’s identity and linear Diophantine equations, Euclid’s lemma, and a monoid where uniqueness fails. Infinitely many primes and the sieve of Eratosthenes.',
  level: 'undergraduate',
  status: 'published',
  order: 1,
  prerequisites: ['math/elementary-mathematics/numbers-and-operations'],
  tags: [
    'divisibility',
    'greatest common divisor',
    'Euclidean algorithm',
    'extended Euclidean algorithm',
    'Lamé’s bound',
    'Bézout’s identity',
    'linear Diophantine equation',
    'Euclid’s lemma',
    'prime number',
    'fundamental theorem of arithmetic',
    'unique factorisation',
    'sieve of Eratosthenes',
    'infinitude of primes',
  ],
  references: [
    { authors: 'G. H. Hardy, E. M. Wright', title: 'An Introduction to the Theory of Numbers', note: '6th ed., revised by D. R. Heath-Brown and J. H. Silverman, Oxford University Press', year: 2008 },
    { authors: 'K. Ireland, M. Rosen', title: 'A Classical Introduction to Modern Number Theory', note: '2nd ed., Graduate Texts in Mathematics 84, Springer', year: 1990 },
    { authors: 'G. Lamé', title: 'Note sur la limite du nombre des divisions dans la recherche du plus grand commun diviseur entre deux nombres entiers', note: 'Comptes rendus de l’Académie des Sciences 19, 867–870', year: 1844 },
    { authors: 'Y. Zhang', title: 'Bounded gaps between primes', note: 'Annals of Mathematics 179(3), 1121–1174', year: 2014 },
  ],
})
