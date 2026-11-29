import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Reactions and Stoichiometry',
  summary: 'Balancing equations, limiting reagents, concentration units, and acid–base, redox and precipitation reactions.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['chemistry/general-chemistry/atoms-and-moles'],
  tags: ['stoichiometry', 'limiting reagent', 'molarity', 'redox', 'balancing equations'],
  outline: [
    'Balancing equations; limiting reagent; yield',
    'Molarity, molality, mass percent, mole fraction',
    'Reaction types: acid–base, redox, precipitation',
  ],
})
