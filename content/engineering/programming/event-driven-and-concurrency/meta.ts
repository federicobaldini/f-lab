import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Event-Driven and Concurrent Programs',
  summary: 'Events and graphical interfaces, threads, and an introduction to parallelism.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['engineering/programming/object-oriented-programming', 'engineering/operating-systems/synchronization'],
  tags: ['event-driven programming', 'GUI', 'thread', 'concurrency', 'parallelism'],
  outline: [
    'Events and callbacks; GUI loops',
    'Threads; data races',
    'Parallelism basics',
  ],
})
