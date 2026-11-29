import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Bistables and Multivibrators',
  summary: 'Comparators with hysteresis, latches, astable and monostable circuits.',
  level: 'undergraduate',
  status: 'planned',
  order: 11,
  prerequisites: ['engineering/electronics/op-amps', 'engineering/digital-logic/asynchronous-networks'],
  tags: ['multivibrator', 'Schmitt trigger', 'astable', 'monostable'],
  outline: [
    'Schmitt trigger',
    'Astable and monostable multivibrators',
  ],
})
