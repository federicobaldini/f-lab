import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Congruences',
  summary:
    'Arithmetic modulo n: the ring ℤ/nℤ, its units and inverses by the extended Euclidean algorithm, linear congruences ax ≡ b with exactly gcd(a, n) solutions, the Chinese remainder theorem as a ring isomorphism, and divisibility tests as computations modulo 9, 11 and 1001.',
  level: 'undergraduate',
  status: 'published',
  order: 2,
  prerequisites: ['math/number-theory/divisibility-and-primes'],
  tags: ['congruence', 'modular arithmetic', 'residue class', 'ring ℤ/nℤ', 'modular inverse', 'unit', 'zero divisor', 'linear congruence', 'Chinese remainder theorem', 'Sunzi', 'casting out nines', 'divisibility tests'],
  references: [
    { authors: 'C. F. Gauss', title: 'Disquisitiones Arithmeticae', note: 'the congruence notation is introduced in Article 2', year: 1801 },
    { authors: 'K. Ireland, M. Rosen', title: 'A Classical Introduction to Modern Number Theory', note: '2nd ed., Graduate Texts in Mathematics 84, Springer', year: 1990 },
    { authors: 'Shen Kangsheng', title: 'Historical development of the Chinese remainder theorem', note: 'Archive for History of Exact Sciences 38, 285–305', year: 1988 },
  ],
})
