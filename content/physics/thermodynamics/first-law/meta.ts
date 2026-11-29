import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The First Law',
  summary: 'Work, heat and internal energy; heat capacities, enthalpy, calorimetry and adiabatic processes of gases.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/thermodynamics/equations-of-state', 'math/multivariable-calculus/conservative-fields'],
  tags: ['first law', 'internal energy', 'heat capacity', 'enthalpy', 'adiabatic process'],
  outline: [
    'Adiabatic work and internal energy; Joule’s experiment',
    'Heat capacities, enthalpy, latent heat, calorimetry',
    'Adiabatic transformations of an ideal gas',
  ],
})
