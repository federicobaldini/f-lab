import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Calibration Methods',
  summary: 'External standards, internal standards, standard additions and matrix effects.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/analytical-chemistry/analytical-process', 'math/statistics/maximum-likelihood'],
  tags: ['calibration curve', 'internal standard', 'standard addition', 'matrix effect'],
  outline: [
    'External calibration; regression',
    'Internal standard',
    'Standard additions; figure: extrapolating to the x-intercept',
  ],
})
