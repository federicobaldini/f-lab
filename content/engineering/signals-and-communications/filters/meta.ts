import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Filters',
  summary: 'Ideal and real filters, FIR filters and their frequency responses.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/signals-and-communications/lti-systems', 'math/fourier-analysis/dft-and-fft'],
  tags: ['filter', 'FIR filter', 'low-pass', 'band-pass'],
  outline: [
    'Ideal low-, high-, band-pass filters',
    'Realisable filters; FIR design',
  ],
})
