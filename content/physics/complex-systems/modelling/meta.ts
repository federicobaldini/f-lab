import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Models and Predictivity',
  summary: 'What a model of a complex system is, the role of nonlinear interactions, and what predictivity means.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/differential-equations/stability'],
  tags: ['model', 'predictivity', 'complexity', 'nonlinearity'],
  outline: [
    'Definitions of complexity',
    'Building models; nonlinear interactions',
    'Predictivity and its limits',
  ],
})
