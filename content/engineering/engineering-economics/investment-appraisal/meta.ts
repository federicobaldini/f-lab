import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Decisions and Investment Appraisal',
  summary: 'Differential analysis for short-term decisions, discounted cash flows, NPV and payback.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/engineering-economics/cost-accounting'],
  tags: ['NPV', 'payback period', 'discounted cash flow', 'relevant cost'],
  outline: [
    'Relevant costs; differential analysis; make-or-buy',
    'Cash flows; discounting; NPV',
    'Payback period and its limits',
  ],
})
