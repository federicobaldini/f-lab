import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fermat, Euler and Wilson',
  summary:
    'Multiplication by a unit permutes the units, which gives Euler’s theorem a^φ(n) ≡ 1 and Fermat’s little theorem; pairing inverses gives Wilson’s theorem. Square-and-multiply, the Fermat primality test and its liars, Carmichael numbers and Korselt’s criterion, and RSA.',
  level: 'undergraduate',
  status: 'published',
  order: 3,
  prerequisites: ['math/number-theory/congruences'],
  tags: ['Fermat little theorem', 'Euler theorem', 'Euler totient', 'Euler phi function', 'Wilson theorem', 'square-and-multiply', 'fast exponentiation', 'Fermat test', 'Fermat pseudoprime', 'Carmichael numbers', 'Korselt criterion', 'RSA', 'public-key cryptography'],
  references: [
    { authors: 'K. Ireland, M. Rosen', title: 'A Classical Introduction to Modern Number Theory', note: '2nd ed., Graduate Texts in Mathematics 84, Springer', year: 1990 },
    { authors: 'R. L. Rivest, A. Shamir, L. Adleman', title: 'A method for obtaining digital signatures and public-key cryptosystems', note: 'Communications of the ACM 21(2), 120–126', year: 1978 },
    { authors: 'W. R. Alford, A. Granville, C. Pomerance', title: 'There are infinitely many Carmichael numbers', note: 'Annals of Mathematics 139, 703–722', year: 1994 },
  ],
})
