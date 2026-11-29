import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Oscillators',
  summary: 'The Barkhausen criterion, describing functions, Wien-bridge, phase-shift, negative-resistance and crystal oscillators.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['engineering/electronics/feedback-amplifiers'],
  tags: ['oscillator', 'Barkhausen criterion', 'Wien bridge', 'crystal oscillator', 'describing function'],
  outline: [
    'Barkhausen criterion; amplitude stabilisation',
    'Wien-bridge and phase-shift oscillators',
    'Cross-coupled negative-resistance and quartz oscillators',
  ],
})
