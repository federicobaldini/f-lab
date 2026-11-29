import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Microcontrollers',
  summary: 'Architecture, memory, peripherals, interrupts and C programming of a microcontroller.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/computer-architecture/input-output', 'engineering/programming/memory-model'],
  tags: ['microcontroller', 'interrupt', 'peripheral', 'embedded C'],
  outline: [
    'Architecture and memory map',
    'Timers, ADC, GPIO; interrupts',
    'Embedded C programming',
  ],
})
