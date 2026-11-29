import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Failure Analysis: FMEA and Fault Trees',
  summary: 'Failure mode and effects (criticality) analysis and fault tree analysis.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/reliability-and-quality/system-reliability'],
  tags: ['FMEA', 'FMECA', 'fault tree analysis', 'criticality'],
  outline: [
    'FMEA and FMECA',
    'Fault trees and their evaluation',
  ],
})
