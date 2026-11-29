import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Primes in Arithmetic Progressions',
  summary: 'Dirichlet’s theorem: every progression a + nq with gcd(a, q) = 1 contains infinitely many primes, through characters of (ℤ/qℤ)ˣ and the non-vanishing of L(1, χ).',
  level: 'graduate',
  status: 'planned',
  order: 9,
  prerequisites: ['math/number-theory/primitive-roots', 'math/number-theory/chebyshev-and-mertens', 'math/complex-analysis/gamma-and-zeta'],
  tags: ['Dirichlet theorem', 'Dirichlet character', 'L-function', 'orthogonality of characters', 'primes in progressions'],
  outline: [
    'Characters of a finite abelian group and their orthogonality; Dirichlet characters mod q',
    'L(s, χ), its Euler product and continuation to Re s > 0 for χ non-principal',
    'Reduction of the theorem to L(1, χ) ≠ 0; the real-character case as the heart of the proof',
    'Figure: prime counts in the residue classes mod q, approaching equal shares (Chebyshev’s bias as a remark)',
  ],
})
