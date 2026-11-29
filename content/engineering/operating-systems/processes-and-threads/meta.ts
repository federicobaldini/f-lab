import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Processes and Threads',
  summary: 'Process states and control blocks, creation and termination, and heavy vs light-weight processes.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/operating-systems/os-structure'],
  tags: ['process', 'thread', 'process control block', 'fork'],
  outline: [
    'Process states and PCB',
    'fork/exec/wait in UNIX',
    'Threads vs processes',
  ],
})
