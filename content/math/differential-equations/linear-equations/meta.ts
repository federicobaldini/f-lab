import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linear Equations of Order n',
  summary: 'The solution space of a homogeneous linear equation, the Wronskian, and variation of constants.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/differential-equations/existence-and-uniqueness', 'math/linear-algebra/bases-and-dimension'],
  tags: ['linear ODE', 'Wronskian', 'superposition', 'variation of constants'],
  outline: [
    'Superposition; the solution space has dimension n',
    'Wronskian and fundamental systems',
    'Non-homogeneous equations; variation of constants',
  ],
})
