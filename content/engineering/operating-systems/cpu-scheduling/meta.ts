import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'CPU Scheduling',
  summary: 'Scheduling criteria and FCFS, SJF, priority, round-robin and multilevel queues.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/operating-systems/processes-and-threads'],
  tags: ['CPU scheduling', 'round robin', 'shortest job first', 'preemption'],
  outline: [
    'Criteria; preemption; dispatcher',
    'FCFS, SJF, priority, RR, multilevel queues; figure: Gantt charts',
    'Scheduling in UNIX and Linux',
  ],
})
