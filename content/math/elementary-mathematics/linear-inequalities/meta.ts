import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linear Inequalities',
  summary:
    'Order on the number line, the rules for manipulating inequalities (and why multiplying by a negative flips them), intervals, and systems of linear inequalities.',
  level: 'introductory',
  status: 'planned',
  order: 7,
  prerequisites: ['math/elementary-mathematics/linear-equations'],
  tags: ['inequality', 'linear inequality', 'interval', 'order'],
  outline: [
    'Order properties of ℝ; compatibility with + and ×',
    'Equivalence principles for inequalities; the sign flip',
    'Intervals and their notation; solution sets on the line',
    'Systems of inequalities as intersections of intervals',
    'Products and quotients: the sign table',
  ],
})
