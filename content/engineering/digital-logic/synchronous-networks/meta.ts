import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Synchronous Sequential Networks',
  summary: 'Flip-flops, clocking and timing, synthesis with D flip-flops, registers, counters and shift registers.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/digital-logic/finite-state-machines', 'engineering/digital-logic/asynchronous-networks'],
  tags: ['flip-flop', 'clock', 'register', 'counter', 'shift register'],
  outline: [
    'D, JK, T flip-flops; edge triggering',
    'Clock period, setup and hold times',
    'Registers, counters, shift registers; synthesis without state diagrams',
  ],
})
