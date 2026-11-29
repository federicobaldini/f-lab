import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Mendelian Inheritance',
  summary: 'Segregation and independent assortment, monohybrid and dihybrid crosses, and testing ratios with χ².',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/probability/axioms-and-conditioning', 'math/statistics/hypothesis-testing'],
  tags: ['Mendel', 'segregation', 'independent assortment', 'dihybrid cross', 'chi-squared test'],
  outline: [
    'Monohybrid and dihybrid crosses',
    'Probability rules for crosses',
    'χ² test of Mendelian ratios',
  ],
})
