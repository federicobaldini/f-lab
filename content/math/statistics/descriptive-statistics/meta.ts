import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Descriptive Statistics',
  summary: 'Frequency tables, histograms, mean, median, variance, percentiles and the sample correlation coefficient.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/elementary-mathematics/functions-and-graphs'],
  tags: ['histogram', 'mean', 'median', 'variance', 'correlation coefficient'],
  outline: [
    'Frequency tables, histograms, ogives',
    'Location and spread; percentiles',
    'Bivariate data and sample correlation',
  ],
})
