import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'PID Controllers and Compensators',
  summary: 'Lead and lag networks, PID control, anti-windup, cascade and feedforward schemes and pole placement.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/control-systems/loop-shaping'],
  tags: ['PID controller', 'lead compensator', 'lag compensator', 'anti-windup', 'feedforward'],
  outline: [
    'Lead and lag networks',
    'PID controllers; tuning; anti-windup',
    'Cascade, prefilter, feedforward; pole placement',
  ],
})
