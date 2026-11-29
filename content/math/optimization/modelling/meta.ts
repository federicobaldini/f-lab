import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Optimisation Models',
  summary: 'Decision variables, objective and constraints; standard models such as diet, transport and scheduling.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/linear-algebra/linear-systems'],
  tags: ['mathematical model', 'objective function', 'constraint', 'operations research'],
  outline: [
    'Variables, objectives, constraints',
    'Classic models',
    'Modelling tricks: absolute values, either–or constraints',
  ],
})
