import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The I/O Subsystem',
  summary: 'Device drivers and programmed, interrupt-driven and DMA I/O.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['engineering/operating-systems/os-structure'],
  tags: ['device driver', 'I/O subsystem', 'DMA', 'interrupt-driven I/O'],
  outline: [
    'I/O subsystem architecture; drivers',
    'Programmed, interrupt-driven and DMA I/O',
  ],
})
