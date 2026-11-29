import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Costs and Break-Even Analysis',
  summary: 'Cost classifications, cost–volume–profit relations, break-even and product costing.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/engineering-economics/financial-statements'],
  tags: ['cost accounting', 'break-even', 'fixed cost', 'variable cost', 'overhead allocation'],
  outline: [
    'Cost concepts and classifications',
    'Cost–volume–profit; break-even; figure: break-even chart',
    'Product costing; allocation of indirect costs',
  ],
})
