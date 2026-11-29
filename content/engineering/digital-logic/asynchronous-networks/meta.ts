import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Asynchronous Sequential Networks',
  summary: 'Combinational networks with feedback, latches, races and the constraints for correct operation.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/digital-logic/finite-state-machines'],
  tags: ['asynchronous circuit', 'latch', 'race condition', 'feedback'],
  outline: [
    'Feedback networks; SR latch',
    'Races and critical races; correct-use constraints',
  ],
})
