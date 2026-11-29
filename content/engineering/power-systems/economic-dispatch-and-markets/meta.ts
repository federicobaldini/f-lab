import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Economic Dispatch and Electricity Markets',
  summary: 'Cost curves, economic dispatch with limits, hydro–thermal coordination, market models, congestion and nodal prices.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/power-systems/power-flow', 'math/optimization/linear-programming'],
  tags: ['economic dispatch', 'electricity market', 'nodal price', 'unit commitment'],
  outline: [
    'Equal incremental cost; limits',
    'Hydro–thermal coordination',
    'Pool and bilateral markets; congestion; nodal prices',
  ],
})
