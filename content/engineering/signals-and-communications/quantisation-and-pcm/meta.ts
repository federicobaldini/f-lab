import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quantisation and PCM',
  summary: 'Uniform and logarithmic quantisation, quantisation noise and pulse-code modulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/fourier-analysis/sampling'],
  tags: ['quantisation', 'PCM', 'quantisation noise', 'companding'],
  outline: [
    'Uniform quantisation; SNR',
    'Logarithmic (μ-law, A-law) quantisation',
    'PCM',
  ],
})
