import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Stereochemistry',
  summary: 'Chirality, enantiomers and diastereomers, CIP rules, Fischer projections, meso compounds and optical activity; axial and planar chirality.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/organic-chemistry/conformations', 'math/group-theory/point-groups'],
  tags: ['stereochemistry', 'chirality', 'enantiomer', 'CIP rules', 'diastereomer'],
  outline: [
    'Chirality and stereocentres; CIP R/S',
    'Enantiomers, diastereomers, meso; optical rotation',
    'Axial and planar chirality; atropisomers',
  ],
})
