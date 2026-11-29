import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Population Growth',
  summary: 'Exponential and logistic growth, life tables, survivorship curves, age structure and r/K selection.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/differential-equations/first-order-equations'],
  tags: ['population growth', 'logistic growth', 'life table', 'r/K selection', 'carrying capacity'],
  outline: [
    'Exponential and logistic growth; figure: logistic curve vs data',
    'Life tables, survivorship, age structure; Leslie matrices',
    'r/K selection; human population',
  ],
})
