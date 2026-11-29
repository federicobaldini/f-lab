import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Feedback in Electronic Circuits',
  summary: 'Negative feedback in amplifiers: gain desensitisation, bandwidth, loop gain, stability margins and slew rate.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['engineering/electronics/op-amps', 'engineering/control-systems/feedback-stability'],
  tags: ['negative feedback', 'loop gain', 'phase margin', 'slew rate'],
  outline: [
    'Feedback topologies and loop gain',
    'Stability: phase and gain margins from datasheets',
    'Slew rate and large-signal limits; LDO as an example',
  ],
})
