import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'DC–DC Converters',
  summary: 'Buck, boost and buck–boost converters, PWM, continuous and discontinuous conduction, and ripple.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/power-electronics/power-switches', 'engineering/circuit-theory/transients'],
  tags: ['buck converter', 'boost converter', 'PWM', 'duty cycle', 'continuous conduction mode'],
  outline: [
    'Volt-second balance; buck in CCM and DCM; figure: inductor current waveform',
    'Boost and buck–boost',
    'Full-bridge DC–DC',
  ],
})
