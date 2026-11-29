import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linear Time-Invariant Systems',
  summary: 'Impulse response, convolution, transfer functions and distortionless transmission.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/fourier-analysis/distributions'],
  tags: ['LTI system', 'impulse response', 'convolution', 'transfer function'],
  outline: [
    'Linearity and time invariance; impulse response',
    'Convolution and frequency response',
    'Distortionless transmission',
  ],
})
