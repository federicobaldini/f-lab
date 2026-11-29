import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Duality',
  summary: 'The dual LP, weak and strong duality, complementary slackness and sensitivity analysis.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/optimization/linear-programming'],
  tags: ['duality', 'complementary slackness', 'shadow price', 'sensitivity analysis'],
  outline: [
    'Dual problem',
    'Weak and strong duality; complementary slackness',
    'Shadow prices',
  ],
})
