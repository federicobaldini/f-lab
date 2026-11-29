import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Primitive Roots',
  summary: 'The order of a unit, the cyclicity of (ℤ/pℤ)ˣ, and the full structure of (ℤ/nℤ)ˣ: cyclic exactly for n = 1, 2, 4, pᵏ, 2pᵏ.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/number-theory/fermat-euler-wilson'],
  tags: ['multiplicative order', 'primitive root', 'cyclic group', 'discrete logarithm', 'Artin conjecture'],
  outline: [
    'Order of a modulo n; ord divides φ(n)',
    'A polynomial of degree d has at most d roots mod p; hence (ℤ/pℤ)ˣ is cyclic (counting elements of each order with φ)',
    'Lifting to pᵏ and 2pᵏ; why (ℤ/2ᵏℤ)ˣ for k ≥ 3 and products of two odd prime powers are not cyclic',
    'Figure: the multiplication-by-g permutation of the residues drawn on a circle; one cycle iff g is a primitive root',
    'Discrete logarithms and Diffie–Hellman; Artin’s conjecture as a remark',
  ],
})
