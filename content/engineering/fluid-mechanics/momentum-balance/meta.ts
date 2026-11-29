import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Control-Volume Momentum Balance',
  summary: 'Reynolds transport theorem and the dynamic forces exerted by streams on bends, nozzles and vanes.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/continuum-mechanics/stress'],
  tags: ['Reynolds transport theorem', 'momentum equation', 'jet force'],
  outline: [
    'Reynolds transport theorem',
    'Forces on bends and nozzles',
    'Jets and vanes',
  ],
})
