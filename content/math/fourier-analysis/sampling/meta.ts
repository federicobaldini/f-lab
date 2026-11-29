import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sampling and the DTFT',
  summary: 'Discrete-time signals, the DTFT, the Nyquist–Shannon sampling theorem and aliasing.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/fourier-analysis/distributions'],
  tags: ['sampling theorem', 'Nyquist', 'aliasing', 'DTFT'],
  outline: [
    'Discrete-time Fourier transform',
    'Sampling theorem and Shannon interpolation',
    'Aliasing; figure: a sampled sine folding back below Nyquist',
  ],
})
