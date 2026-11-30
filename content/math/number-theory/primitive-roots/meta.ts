import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Primitive Roots',
  summary:
    'The order of a unit and the cycles of multiplication by it; a counting proof that every prime has φ(p − 1) primitive roots; lifting to prime powers, and why (ℤ/nℤ)ˣ is cyclic exactly for n = 1, 2, 4, pᵏ, 2pᵏ; the Carmichael function, discrete logarithms, Diffie–Hellman and Artin’s conjecture.',
  level: 'undergraduate',
  status: 'published',
  order: 4,
  prerequisites: ['math/number-theory/fermat-euler-wilson'],
  tags: [
    'multiplicative order',
    'order of a unit',
    'primitive root',
    'cyclic group',
    'group of units',
    'Lagrange theorem polynomial congruences',
    'Carmichael function',
    'discrete logarithm',
    'index',
    'Euler criterion',
    'Diffie–Hellman key exchange',
    'Artin conjecture',
  ],
  references: [
    { authors: 'K. Ireland, M. Rosen', title: 'A Classical Introduction to Modern Number Theory', note: '2nd ed., Graduate Texts in Mathematics 84, Springer; Chapter 4, The Structure of U(ℤ/nℤ)', year: 1990 },
    { authors: 'C. F. Gauss', title: 'Disquisitiones Arithmeticae', note: 'Leipzig', year: 1801 },
    { authors: 'W. Diffie, M. E. Hellman', title: 'New directions in cryptography', note: 'IEEE Transactions on Information Theory 22(6), 644–654', year: 1976 },
    { authors: 'C. Hooley', title: 'On Artin’s conjecture', note: 'Journal für die reine und angewandte Mathematik 225, 209–220', year: 1967 },
    { authors: 'D. R. Heath-Brown', title: 'Artin’s conjecture for primitive roots', note: 'Quarterly Journal of Mathematics 37(1), 27–38', year: 1986 },
  ],
})
