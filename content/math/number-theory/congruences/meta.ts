import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Congruences',
  summary: 'Arithmetic modulo n: the ring ℤ/nℤ, its units, linear congruences, and the Chinese remainder theorem as a ring isomorphism.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/number-theory/divisibility-and-primes'],
  tags: ['congruence', 'modular arithmetic', 'residue classes', 'Chinese remainder theorem', 'modular inverse'],
  outline: [
    'Congruence as an equivalence relation compatible with + and ×; the ring ℤ/nℤ',
    'Units of ℤ/nℤ are the classes coprime to n; inverses by the extended Euclidean algorithm',
    'Linear congruences ax ≡ b (mod n): solvable iff gcd(a, n) | b, with gcd(a, n) solutions',
    'Chinese remainder theorem: ℤ/mnℤ ≅ ℤ/mℤ × ℤ/nℤ for coprime m, n; figure: the m × n torus grid walked by k ↦ (k mod m, k mod n)',
    'Divisibility tests and casting out nines as computations in ℤ/9ℤ and ℤ/11ℤ',
  ],
})
