import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Generator Control and Frequency Regulation',
  summary: 'Generators on the grid, capability curves, governors and frequency–power regulation, voltage regulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/power-systems/power-flow', 'engineering/electrical-machines/synchronous-machines'],
  tags: ['frequency regulation', 'droop control', 'capability curve', 'voltage regulation'],
  outline: [
    'Capability curves',
    'Droop and primary/secondary frequency control',
    'Reactive power and voltage control',
  ],
})
