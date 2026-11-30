import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Elementary Functions',
  summary:
    'exp, log, real powers, sine and cosine defined by power series, with every property derived from f′ = f and f″ = −f: the functional equation, the laws of powers, periodicity, and π as twice the first zero of cos.',
  level: 'undergraduate',
  status: 'published',
  order: 12,
  prerequisites: ['math/real-analysis/uniform-convergence', 'math/real-analysis/taylor', 'math/real-analysis/riemann-integral', 'math/elementary-mathematics/exponentials-and-logarithms', 'math/elementary-geometry/trigonometry'],
  tags: ['exponential function', 'natural logarithm', 'real powers', 'sine and cosine', 'definition of π', 'Euler number', 'inverse trigonometric functions', 'hyperbolic functions', 'Cauchy functional equation', 'Hamel basis', 'Euler formula'],
  references: [
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 8', year: 1976 },
    { authors: 'G. Hamel', title: 'Eine Basis aller Zahlen und die unstetigen Lösungen der Funktionalgleichung f(x+y) = f(x) + f(y)', note: 'Mathematische Annalen 60, 459–462', year: 1905 },
    { authors: 'C. Hermite', title: 'Sur la fonction exponentielle', note: 'Comptes rendus de l’Académie des sciences 77, 18–24, 74–79, 226–233, 285–293', year: 1873 },
    { authors: 'F. Lindemann', title: 'Ueber die Zahl π', note: 'Mathematische Annalen 20, 213–225', year: 1882 },
  ],
})
