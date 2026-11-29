import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Prevention and Screening',
  summary: 'Levels of prevention, and screening tests: sensitivity, specificity and predictive values by Bayes’ theorem.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/public-health/epidemiology', 'math/probability/axioms-and-conditioning'],
  tags: ['screening', 'sensitivity', 'specificity', 'predictive value', 'prevention'],
  outline: [
    'Primary, secondary, tertiary prevention',
    'Sensitivity, specificity, predictive values; figure: positive predictive value vs prevalence',
  ],
})
