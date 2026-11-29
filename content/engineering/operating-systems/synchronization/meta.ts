import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Synchronisation',
  summary: 'Critical sections, mutual exclusion, test-and-set, semaphores and monitors.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/operating-systems/processes-and-threads'],
  tags: ['mutual exclusion', 'semaphore', 'monitor', 'critical section', 'deadlock'],
  outline: [
    'Critical section problem; test-and-set',
    'Semaphores; producer–consumer',
    'Monitors; Java threads; deadlock',
  ],
})
