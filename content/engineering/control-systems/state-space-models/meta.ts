import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'State-Space Models',
  summary: 'Continuous-time systems in state form, equilibria, linearisation and internal stability.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/differential-equations/stability'],
  tags: ['state space', 'linearisation', 'equilibrium', 'internal stability'],
  outline: [
    'Feedback: the idea and the block diagram',
    'State-space models; motions and equilibria',
    'Linearisation; stability via eigenvalues',
  ],
})
