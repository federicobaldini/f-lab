import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Frequency-Domain Design',
  summary: 'From specifications to a controller: static specifications and the internal model principle, and loop shaping.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/control-systems/feedback-stability'],
  tags: ['loop shaping', 'internal model principle', 'steady-state error', 'controller design'],
  outline: [
    'Translating specifications',
    'Static specifications; type of a system; internal model principle',
    'Two-stage design; examples',
  ],
})
