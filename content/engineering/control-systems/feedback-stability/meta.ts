import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Stability of Feedback Systems',
  summary: 'Closed-loop stability, the Nyquist and Bode criteria, gain and phase margins, and sensitivity functions.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/control-systems/frequency-response', 'math/complex-analysis/argument-principle'],
  tags: ['Nyquist criterion', 'phase margin', 'gain margin', 'sensitivity function'],
  outline: [
    'Closed-loop poles; Nyquist criterion',
    'Bode criterion; gain and phase margins',
    'Sensitivity and complementary sensitivity',
  ],
})
