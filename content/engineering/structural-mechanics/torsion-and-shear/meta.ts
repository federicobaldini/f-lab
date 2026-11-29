import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Torsion and Shear',
  summary: 'Torsion of circular shafts and thin sections, and shear stresses by Jourawsky’s formula.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/structural-mechanics/axial-and-bending'],
  tags: ['torsion', 'shear stress', 'Jourawsky formula', 'thin-walled section'],
  outline: [
    'Circular shafts',
    'Thin-walled open and closed sections',
    'Jourawsky shear stresses',
  ],
})
