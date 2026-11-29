import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Rate Laws and Integrated Rate Equations',
  summary: 'Rate, order and molecularity, integrated rate laws of first, second and nth order, and half-lives.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['chemistry/general-chemistry/reactions-and-stoichiometry', 'math/differential-equations/first-order-equations'],
  tags: ['rate law', 'reaction order', 'half-life', 'rate constant', 'molecularity'],
  outline: [
    'Rate, order, molecularity; units of k',
    'Integrated laws; half-lives; figure: linearised plots',
    'Determining orders from data',
  ],
})
