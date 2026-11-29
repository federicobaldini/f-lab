import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Deflection of Beams',
  summary: 'The elastic line equation, Mohr’s theorems, superposition and the conjugate beam.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/structural-mechanics/axial-and-bending', 'math/differential-equations/linear-equations'],
  tags: ['deflection', 'elastic line', 'Mohr theorems', 'conjugate beam'],
  outline: [
    'Elastic-line equation',
    'Mohr’s theorems; conjugate beam',
    'Superposition tables',
  ],
})
