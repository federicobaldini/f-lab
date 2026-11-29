import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Permanent-Magnet and Brushless Machines',
  summary: 'PM synchronous, brushless DC and reluctance machines and their control.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/electrical-machines/synchronous-machines', 'engineering/electrical-machines/dc-machines'],
  tags: ['brushless motor', 'permanent magnet motor', 'reluctance motor', 'BLDC'],
  outline: [
    'Trapezoidal and sinusoidal back-EMF machines',
    'Reluctance machines',
    'Speed control',
  ],
})
