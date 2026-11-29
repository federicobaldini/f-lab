import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Action Potential',
  summary: 'Voltage-gated channels, the Hodgkin–Huxley model, propagation and saltatory conduction.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/physiology/membrane-potential', 'math/differential-equations/stability'],
  tags: ['action potential', 'Hodgkin-Huxley', 'voltage-gated channel', 'cable equation', 'saltatory conduction'],
  outline: [
    'Hodgkin–Huxley model; figure: simulated spike',
    'Refractory periods',
    'Cable equation; myelin and saltatory conduction',
  ],
})
