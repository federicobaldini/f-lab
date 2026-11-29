import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Reactions of Complexes',
  summary: 'Ligand substitution mechanisms, lability and inertness, and electron-transfer reactions with an outline of Marcus theory.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['chemistry/inorganic-chemistry/crystal-field-theory', 'chemistry/chemical-kinetics/reaction-mechanisms-kinetics'],
  tags: ['ligand substitution', 'lability', 'electron transfer', 'Marcus theory'],
  outline: [
    'Associative, dissociative, interchange mechanisms',
    'Labile vs inert complexes',
    'Inner- and outer-sphere electron transfer; Marcus theory',
  ],
})
