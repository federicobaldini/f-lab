import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Stress and the Balance Laws',
  summary: 'Body and surface forces, Cauchy’s stress tensor, conservation of mass, momentum and angular momentum, and the energy equation.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/continuum-mechanics/strain'],
  tags: ['stress tensor', 'Cauchy', 'conservation of momentum', 'principal stress', 'continuity equation'],
  outline: [
    'Traction and Cauchy’s theorem; symmetry of stress',
    'Principal stresses; maximum shear; mean pressure',
    'Mass, momentum and energy balance',
  ],
})
