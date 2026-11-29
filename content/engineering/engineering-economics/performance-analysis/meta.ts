import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Financial Performance Analysis',
  summary: 'Profitability, liquidity and solvency ratios.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/engineering-economics/financial-statements'],
  tags: ['financial ratios', 'ROI', 'liquidity', 'solvency'],
  outline: [
    'Profitability measures',
    'Financial equilibrium and solvency indicators',
  ],
})
