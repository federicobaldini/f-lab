import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cutting Tools and Tool Life',
  summary: 'Tool geometry and materials, wear mechanisms and Taylor’s tool-life equation; optimal cutting speed.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/manufacturing/cutting-mechanics'],
  tags: ['cutting tool', 'tool wear', 'Taylor equation', 'tool life'],
  outline: [
    'Geometry and materials',
    'Wear; Taylor’s law',
    'Economic cutting speed',
  ],
})
