import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'System Reliability and Availability',
  summary: 'Series, parallel and k-out-of-n systems, redundancy, availability, MTBF and MTTR.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/reliability-and-quality/reliability-functions'],
  tags: ['system reliability', 'redundancy', 'availability', 'MTBF', 'MTTR'],
  outline: [
    'Series, parallel, k-out-of-n; redundancy',
    'Repairable systems; availability; MTBF and MTTR',
    'Mission reliability',
  ],
})
