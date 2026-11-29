import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Normal Families and the Riemann Mapping Theorem',
  summary:
    'Every simply connected proper subdomain of ℂ is conformally equivalent to the unit disc. The proof goes through Montel’s theorem and an extremal problem. Carathéodory’s theorem describes the boundary, and the Schwarz–Christoffel formula computes the map onto polygons.',
  level: 'graduate',
  status: 'published',
  order: 12,
  prerequisites: ['math/complex-analysis/maximum-modulus', 'math/complex-analysis/mobius-transformations', 'math/complex-analysis/argument-principle'],
  tags: ['normal family', 'Montel theorem', 'Arzelà–Ascoli', 'Riemann mapping theorem', 'Koebe square-root trick', 'conformal radius', 'uniformisation', 'Carathéodory theorem', 'Schwarz–Christoffel', 'parameter problem', 'crowding'],
  references: [
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11', year: 1978 },
    { authors: 'Ch. Pommerenke', title: 'Boundary Behaviour of Conformal Maps', note: 'Springer, Grundlehren der mathematischen Wissenschaften 299', year: 1992 },
    { authors: 'T. A. Driscoll, L. N. Trefethen', title: 'Schwarz–Christoffel Mapping', note: 'Cambridge Monographs on Applied and Computational Mathematics 8, Cambridge University Press', year: 2002 },
    { authors: 'L. N. Trefethen', title: 'Numerical computation of the Schwarz–Christoffel transformation', note: 'SIAM Journal on Scientific and Statistical Computing 1(1), 82–102', year: 1980 },
  ],
})
