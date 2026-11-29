import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Loads and Stress Concentration',
  summary: 'From machine function to loads, structural models, stress concentration factors, residual and thermal stresses.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/structural-mechanics/torsion-and-shear'],
  tags: ['stress concentration', 'notch', 'load analysis', 'residual stress'],
  outline: [
    'Load paths and structural models',
    'Stress concentration factors',
    'Residual and thermal stresses',
  ],
})
