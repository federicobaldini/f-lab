import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Power Series and Analytic Functions',
  summary:
    'Power series converge on discs and can be differentiated term by term. They define exp, sin, cos and Log rigorously, and on the boundary circle anything can happen: Abel’s theorem, singular points and natural boundaries.',
  level: 'undergraduate',
  status: 'published',
  order: 5,
  prerequisites: ['math/complex-analysis/complex-functions', 'math/complex-analysis/holomorphy', 'math/real-analysis/series', 'math/real-analysis/uniform-convergence'],
  tags: ['power series', 'radius of convergence', 'Cauchy–Hadamard', 'analytic function', 'term-by-term differentiation', 'exponential', 'Abel’s theorem', 'Tauberian theorem', 'natural boundary', 'Vivanti–Pringsheim', 'Jentzsch theorem', 'Szegő curve'],
  references: [
    { authors: 'L. V. Ahlfors', title: 'Complex Analysis', note: '3rd ed., McGraw-Hill, Ch. 2 §§2–3', year: 1979 },
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11, Ch. III §1', year: 1978 },
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 8', year: 1976 },
    { authors: 'A. Tauber', title: 'Ein Satz aus der Theorie der unendlichen Reihen', note: 'Monatshefte für Mathematik und Physik 8, 273–277', year: 1897 },
    { authors: 'J. E. Littlewood', title: 'The converse of Abel’s theorem on power series', note: 'Proceedings of the London Mathematical Society (2) 9, 434–448', year: 1911 },
    { authors: 'R. Jentzsch', title: 'Untersuchungen zur Theorie der Folgen analytischer Funktionen', note: 'Acta Mathematica 41, 219–251', year: 1916 },
    { authors: 'G. Szegő', title: 'Über eine Eigenschaft der Exponentialreihe', note: 'Sitzungsberichte der Berliner Mathematischen Gesellschaft 23, 50–64', year: 1924 },
  ],
})
