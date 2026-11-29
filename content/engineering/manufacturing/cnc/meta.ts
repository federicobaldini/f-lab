import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'CNC Machining',
  summary: 'Numerical control principles, machine architectures and part programming.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/manufacturing/machining-processes'],
  tags: ['CNC', 'G-code', 'machining centre', 'numerical control'],
  outline: [
    'NC principles; axes and interpolation',
    'Lathes and machining centres',
    'Part programming',
  ],
})
