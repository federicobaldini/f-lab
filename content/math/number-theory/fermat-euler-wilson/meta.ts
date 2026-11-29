import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fermat, Euler and Wilson',
  summary: 'Lagrange’s theorem in the group (ℤ/nℤ)ˣ gives Fermat’s little theorem and Euler’s theorem; Wilson’s theorem characterises primes; RSA is the application.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/number-theory/congruences'],
  tags: ['Fermat little theorem', 'Euler theorem', 'Euler totient', 'Wilson theorem', 'RSA', 'Carmichael numbers', 'fast exponentiation'],
  outline: [
    'Euler’s φ, multiplicative via the Chinese remainder theorem; φ(n) = n ∏(1 − 1/p)',
    'Euler’s theorem a^φ(n) ≡ 1 from the orbit argument (Lagrange in (ℤ/nℤ)ˣ); Fermat’s little theorem',
    'Wilson’s theorem (p − 1)! ≡ −1 (mod p) by pairing inverses; the converse',
    'Fermat test and Carmichael numbers (561) as counterexamples to its converse',
    'RSA: key generation, correctness, and why factoring is the bottleneck; square-and-multiply',
  ],
})
