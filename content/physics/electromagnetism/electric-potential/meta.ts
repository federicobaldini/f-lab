import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electric Potential',
  summary: 'Conservative fields, potential, the Poisson and Laplace equations, and electrostatic energy.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/electromagnetism/gauss-law', 'math/multivariable-calculus/conservative-fields'],
  tags: ['electric potential', 'Poisson equation', 'Laplace equation', 'electrostatic energy'],
  outline: [
    'Circulation and curl; potential',
    'Poisson and Laplace equations',
    'Energy of charge systems; energy density',
  ],
})
