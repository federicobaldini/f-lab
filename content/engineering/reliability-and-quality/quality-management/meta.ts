import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quality Management Systems',
  summary: 'ISO 9000, the PDCA cycle, total quality management and lean production.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/reliability-and-quality/statistical-process-control'],
  tags: ['ISO 9000', 'PDCA', 'lean production', 'total quality management', 'Toyota Production System'],
  outline: [
    'ISO 9000 and PDCA',
    'TQM',
    'Toyota Production System; lean; world-class manufacturing',
  ],
})
