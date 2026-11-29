import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Message Passing and IPC',
  summary: 'Direct and indirect, synchronous and asynchronous communication; pipes, FIFOs and signals.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/operating-systems/processes-and-threads'],
  tags: ['message passing', 'pipe', 'signal', 'IPC'],
  outline: [
    'Communication models; buffering',
    'UNIX pipes and FIFOs',
    'Signals',
  ],
})
