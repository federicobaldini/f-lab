import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Atoms, Molecules and the Mole',
  summary: 'The laws of chemical combination, atomic and mass numbers, isotopes, atomic mass, the mole and formulas.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/elementary-mathematics/powers-and-roots'],
  tags: ['mole', 'Avogadro number', 'isotope', 'atomic mass', 'chemical formula'],
  outline: [
    'Lavoisier, Proust and Dalton; elements, compounds, mixtures',
    'Atomic and mass numbers; isotopes; atomic and molecular weights',
    'The mole; empirical and molecular formulas',
  ],
})
