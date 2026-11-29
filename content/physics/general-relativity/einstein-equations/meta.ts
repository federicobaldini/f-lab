import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Einstein’s Field Equations',
  summary: 'The stress-energy tensor of matter, Einstein’s equations and their Newtonian limit.',
  level: 'graduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/general-relativity/geodesics', 'math/differential-geometry/curvature', 'physics/special-relativity/covariant-electrodynamics'],
  tags: ['Einstein equations', 'stress-energy tensor', 'perfect fluid', 'general covariance'],
  outline: [
    'General covariance; stress-energy tensor; perfect fluid',
    'Einstein’s equations',
    'Weak-field limit',
  ],
})
