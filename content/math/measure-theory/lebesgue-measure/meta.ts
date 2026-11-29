import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Lebesgue Measure',
  summary: 'σ-algebras, measures, outer measure and the construction of Lebesgue measure; a non-measurable set.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/multivariable-calculus/multiple-integrals', 'math/foundations/cardinality'],
  tags: ['measure', 'σ-algebra', 'Lebesgue measure', 'outer measure', 'Vitali set'],
  outline: [
    'σ-algebras and measures; measure spaces',
    'Outer measure and Carathéodory construction',
    'Vitali’s non-measurable set',
  ],
})
