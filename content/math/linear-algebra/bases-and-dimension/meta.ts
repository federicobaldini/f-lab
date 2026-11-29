import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Bases and Dimension',
  summary: 'Linear independence, bases, dimension and rank; the Grassmann formula.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/linear-algebra/vector-spaces'],
  tags: ['basis', 'dimension', 'linear independence', 'rank', 'Grassmann formula'],
  outline: [
    'Linear independence; existence of bases; exchange lemma',
    'Dimension, rank of a matrix, Grassmann formula',
  ],
})
