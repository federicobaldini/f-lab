import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Epidemiology',
  summary: 'Measures of frequency and association, study designs, causation and the determinants of health.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/statistics/estimation'],
  tags: ['epidemiology', 'incidence', 'prevalence', 'relative risk', 'causation'],
  outline: [
    'Incidence, prevalence, risk',
    'Cohort, case–control and cross-sectional studies',
    'Causation criteria; determinants of health',
  ],
})
