import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Datapath and Sequential Control',
  summary: 'A multicycle datapath and its hardwired or microprogrammed control unit.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/computer-architecture/instruction-sets'],
  tags: ['datapath', 'control unit', 'microprogramming', 'multicycle'],
  outline: [
    'Datapath components',
    'Sequential control unit: hardwired and microprogrammed',
  ],
})
