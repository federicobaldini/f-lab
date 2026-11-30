import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Groups, Rings and Fields',
  summary: 'The algebraic structures behind linear algebra: groups, rings and fields, with ℤ, ℚ, ℝ, ℂ and ℤ/pℤ as examples.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/foundations/sets-functions-relations', 'math/elementary-mathematics/fractions-and-rationals'],
  tags: ['group', 'ring', 'field', 'algebraic structure'],
  outline: [
    'Operations, groupoids, groups, rings, fields',
    'Examples and non-examples; the fields ℤ/pℤ',
  ],
})
