import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Integer Programming',
  summary: 'Integer models, LP relaxation, cutting planes and branch and bound.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/optimization/linear-programming'],
  tags: ['integer programming', 'branch and bound', 'cutting plane', 'LP relaxation'],
  outline: [
    'Integer models; relaxations',
    'Branch and bound',
    'Cutting planes; total unimodularity',
  ],
})
