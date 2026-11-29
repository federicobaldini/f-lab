import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Analytical Process and Data Quality',
  summary: 'Steps of an analysis, figures of merit, statistics of replicate measurements and quality assurance.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/statistics/estimation', 'physics/experimental-methods/error-propagation'],
  tags: ['analytical process', 'accuracy', 'precision', 'detection limit', 'quality assurance'],
  outline: [
    'From question to result',
    'Mean, standard deviation, confidence intervals, significance tests',
    'Detection limit, sensitivity, selectivity',
  ],
})
