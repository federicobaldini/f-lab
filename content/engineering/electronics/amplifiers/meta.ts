import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Amplifiers',
  summary: 'Amplifier models, gain and bandwidth, multistage amplifiers.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/electronics/bjt', 'engineering/electronics/mosfet'],
  tags: ['amplifier', 'gain', 'bandwidth', 'multistage amplifier'],
  outline: [
    'Amplifier models; input and output impedance',
    'Single-stage amplifiers',
    'Multistage amplifiers; frequency response',
  ],
})
