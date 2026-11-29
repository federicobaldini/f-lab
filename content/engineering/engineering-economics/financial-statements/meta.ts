import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Financial Statements',
  summary: 'Income and wealth, the income statement, balance sheet and cash-flow statement, and how operations affect them.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/engineering-economics/the-firm'],
  tags: ['balance sheet', 'income statement', 'cash flow statement', 'accounting'],
  outline: [
    'Income and wealth; double entry',
    'Income statement, balance sheet, cash-flow statement',
    'Annual accounts',
  ],
})
