import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Operating-System Structure',
  summary: 'Dual mode, interrupts and system calls; monolithic, layered, modular and virtual-machine organisations.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/computer-architecture/input-output'],
  tags: ['system call', 'kernel', 'dual mode', 'virtual machine'],
  outline: [
    'Evolution: batch, multiprogramming, time-sharing',
    'Dual mode; interrupts; system calls',
    'Monolithic, layered, modular, VM structures; UNIX/Linux and Windows',
  ],
})
