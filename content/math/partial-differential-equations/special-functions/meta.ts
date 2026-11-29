import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Separation in Curvilinear Coordinates and Special Functions',
  summary: 'Bessel functions and Legendre polynomials from separating variables in cylinders and spheres; Sturm–Liouville problems.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/partial-differential-equations/laplace-equation', 'math/partial-differential-equations/wave-equation-pde', 'math/functional-analysis/spectral-theory'],
  tags: ['Bessel function', 'Legendre polynomial', 'Sturm-Liouville', 'spherical harmonics'],
  outline: [
    'Sturm–Liouville eigenproblems',
    'Bessel functions: circular drum',
    'Legendre polynomials and spherical harmonics',
  ],
})
