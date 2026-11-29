import { defineModule } from '@/registry/types'

export default defineModule({
  title: "The Weierstrass Approximation Theorem",
  summary:
    "Every continuous function on a closed interval is a uniform limit of polynomials. Proved constructively with Bernstein polynomials, and placed in the context of Stone–Weierstrass.",
  level: 'graduate',
  status: 'published',
  order: 10,
  prerequisites: ['math/real-analysis/uniform-convergence'],
  tags: ['Weierstrass approximation theorem', 'Bernstein polynomials', 'modulus of continuity', 'Stone–Weierstrass', 'uniform approximation', 'equioscillation', 'binomial distribution'],
  references: [
    { authors: 'S. N. Bernstein', title: 'Démonstration du théorème de Weierstrass fondée sur le calcul des probabilités', note: 'Communications de la Société mathématique de Kharkow (2) 13, 1–2', year: 1912 },
    { authors: 'M. H. Stone', title: 'The generalized Weierstrass approximation theorem', note: 'Mathematics Magazine 21(4) and 21(5)', year: 1948 },
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 7', year: 1976 },
    { authors: 'L. N. Trefethen', title: 'Approximation Theory and Approximation Practice', note: 'extended ed., SIAM, Ch. 8', year: 2019 },
  ],
})
