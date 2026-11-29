import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Metric and Normed Spaces',
  summary: 'Distance and norm, open and closed sets, convergence, compactness and completeness in ℝⁿ and beyond.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/real-analysis/topology-of-the-line', 'math/linear-algebra/inner-product-spaces'],
  tags: ['metric space', 'norm', 'compactness', 'completeness', 'open set'],
  outline: [
    'Metrics and norms; equivalence of norms in ℝⁿ',
    'Open, closed, compact (Heine–Borel), connected sets',
    'Completeness; Bolzano–Weierstrass in ℝⁿ',
    'Contraction theorem and its application to the Cauchy problem',
  ],
})
