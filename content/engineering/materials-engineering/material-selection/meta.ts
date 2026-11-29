import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Material Selection and Failure Analysis',
  summary: 'Choosing materials and treatments for a component, and investigating failures by metallography and fractography.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/materials-engineering/heat-treatments', 'engineering/materials-engineering/light-alloys'],
  tags: ['material selection', 'Ashby chart', 'failure analysis', 'fractography'],
  outline: [
    'Selection criteria and charts',
    'Metallography and fractography',
    'Case studies',
  ],
})
