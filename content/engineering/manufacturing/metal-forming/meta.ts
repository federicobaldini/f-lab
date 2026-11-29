import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Plasticity and Metal Forming',
  summary: 'Yield criteria and flow rules, material testing, and the analysis of upsetting, rolling and drawing.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/structural-mechanics/stress-and-failure'],
  tags: ['metal forming', 'plasticity', 'rolling', 'forging', 'drawing'],
  outline: [
    'Yield criteria; flow rules; equivalent strain',
    'Characterisation tests; friction',
    'Slab method: upsetting, rolling, drawing',
  ],
})
