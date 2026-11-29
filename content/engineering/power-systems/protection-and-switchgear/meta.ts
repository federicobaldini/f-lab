import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Protection and Switchgear',
  summary: 'Circuit breakers and arc interruption, fuses and relays, protection schemes and coordination.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/power-systems/fault-analysis'],
  tags: ['circuit breaker', 'protective relay', 'selectivity', 'switchgear'],
  outline: [
    'MV and LV switchgear; arc interruption',
    'Fuses and relays',
    'Selectivity and coordination',
  ],
})
