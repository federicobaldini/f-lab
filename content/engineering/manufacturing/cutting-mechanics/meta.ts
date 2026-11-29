import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Mechanics of Metal Cutting',
  summary: 'Chip formation, Merchant’s model, cutting forces, power and temperature.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/materials-engineering/mechanical-testing'],
  tags: ['metal cutting', 'Merchant model', 'cutting force', 'chip formation'],
  outline: [
    'Orthogonal cutting; chip types',
    'Merchant’s model; forces and power',
    'Heat in cutting',
  ],
})
