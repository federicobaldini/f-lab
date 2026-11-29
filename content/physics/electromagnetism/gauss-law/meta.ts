import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Gauss’s Law',
  summary: 'Electric flux, Gauss’s law in integral and differential form, and symmetric charge distributions.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/electromagnetism/coulomb-and-electric-field', 'math/multivariable-calculus/integral-theorems'],
  tags: ['Gauss law', 'electric flux', 'divergence'],
  outline: [
    'Flux and Gauss’s law',
    'Spheres, cylinders, planes',
    'Differential form ∇·E = ρ/ε₀',
  ],
})
