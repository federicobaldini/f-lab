import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Statically Indeterminate Structures',
  summary: 'The force and displacement methods for hyperstatic beams and frames.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/structural-mechanics/deflections'],
  tags: ['statically indeterminate', 'force method', 'displacement method', 'compatibility'],
  outline: [
    'Compatibility equations; force method',
    'Displacement method',
    'Continuous beams',
  ],
})
