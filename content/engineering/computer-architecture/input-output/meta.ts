import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Input/Output',
  summary: 'I/O ports, polling, interrupts and DMA.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/computer-architecture/memory-systems'],
  tags: ['I/O', 'interrupt', 'DMA', 'polling'],
  outline: [
    'Memory-mapped and isolated I/O',
    'Polling vs interrupts',
    'DMA',
  ],
})
