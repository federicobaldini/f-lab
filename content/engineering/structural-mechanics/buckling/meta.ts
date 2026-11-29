import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Buckling',
  summary: 'Euler’s critical load, slenderness and the stability of compressed members.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['engineering/structural-mechanics/deflections', 'math/linear-algebra/eigenvalues'],
  tags: ['buckling', 'Euler load', 'slenderness', 'stability'],
  outline: [
    'Euler critical load as an eigenvalue problem',
    'End conditions; slenderness',
    'Imperfections and design curves',
  ],
})
