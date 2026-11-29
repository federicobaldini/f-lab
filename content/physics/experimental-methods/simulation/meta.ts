import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Simulating Experiments',
  summary: 'Monte Carlo simulation of measurements, detector resolution and efficiency, and analysis frameworks such as ROOT.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/experimental-methods/data-fitting', 'math/probability/monte-carlo'],
  tags: ['simulation', 'Monte Carlo', 'detector resolution', 'ROOT'],
  outline: [
    'Generating physical distributions',
    'Modelling resolution and efficiency',
    'Histograms, n-tuples and fits in an analysis framework',
  ],
})
