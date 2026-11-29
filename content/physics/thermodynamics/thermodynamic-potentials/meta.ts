import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Thermodynamic Potentials',
  summary: 'Enthalpy, Helmholtz and Gibbs free energies, Maxwell relations, chemical potential and equilibrium conditions.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/thermodynamics/entropy', 'math/multivariable-calculus/differential'],
  tags: ['free energy', 'Gibbs energy', 'Maxwell relations', 'chemical potential', 'Legendre transform'],
  outline: [
    'U, H, F, G as Legendre transforms',
    'Maxwell relations; TdS equations',
    'Open systems; chemical potential; equilibrium and stability conditions',
  ],
})
