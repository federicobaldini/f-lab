import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Turbomachinery Principles',
  summary: 'Euler’s turbomachine equation, velocity triangles, losses and similarity laws.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/fluid-mechanics/momentum-balance', 'engineering/applied-thermodynamics/control-volume-balances'],
  tags: ['Euler turbine equation', 'velocity triangle', 'specific speed', 'similarity laws'],
  outline: [
    'Euler equation; velocity triangles',
    'Losses and efficiencies',
    'Similarity laws; specific speed',
  ],
})
