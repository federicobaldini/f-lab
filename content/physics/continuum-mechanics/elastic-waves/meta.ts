import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Elastic Waves',
  summary: 'The Cauchy–Navier equation and its P and S wave solutions.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/continuum-mechanics/linear-elasticity', 'physics/waves-and-optics/wave-equation'],
  tags: ['elastic waves', 'P waves', 'S waves', 'Navier equation'],
  outline: [
    'Cauchy–Navier equation',
    'Irrotational (P) and solenoidal (S) waves; speeds',
  ],
})
