import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Chemical Thermodynamics',
  summary: 'Reaction enthalpy and Hess’s law, standard enthalpies of formation, entropy, Gibbs free energy and spontaneity.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['chemistry/general-chemistry/reactions-and-stoichiometry', 'physics/thermodynamics/thermodynamic-potentials'],
  tags: ['enthalpy', 'Hess law', 'Gibbs free energy', 'spontaneity', 'standard state'],
  outline: [
    'Reaction heat; Hess’s law; standard enthalpies of formation',
    'Absolute entropy; second and third laws',
    'ΔG = ΔH − TΔS; temperature dependence of spontaneity',
  ],
})
