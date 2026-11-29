import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'High Availability',
  summary: 'Dependability concepts, RAID, backup strategies and clustering.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/system-administration/local-administration', 'engineering/reliability-and-quality/system-reliability'],
  tags: ['high availability', 'RAID', 'backup', 'clustering', 'dependability'],
  outline: [
    'Dependability: faults, errors, failures',
    'RAID levels and backups',
    'Clustering for highly available services',
  ],
})
