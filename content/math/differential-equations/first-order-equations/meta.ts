import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'First-Order Equations',
  summary: 'Separable and linear first-order equations, the Cauchy problem, and the integrating factor.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/real-analysis/integration-techniques'],
  tags: ['separable equation', 'linear equation', 'Cauchy problem', 'integrating factor'],
  outline: [
    'Cauchy problem; direction fields',
    'Separable equations; maximal solutions and blow-up',
    'Linear equations y′ = a(t)y + b(t); variation of constants',
  ],
})
