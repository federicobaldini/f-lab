import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Axioms, Conditioning and Bayes',
  summary: 'Kolmogorov’s axioms, conditional probability, independence, total probability and Bayes’ formula.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/probability/combinatorics', 'math/foundations/sets-functions-relations'],
  tags: ['Kolmogorov axioms', 'conditional probability', 'independence', 'Bayes theorem'],
  outline: [
    'Events, axioms, classical and frequentist assignments',
    'Conditional probability, independence, total probability',
    'Bayes’ formula; reliability of series and parallel systems',
  ],
})
