import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Energy and Power Spectra',
  summary: 'Autocorrelation, energy and power spectral densities, and random signals.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/signals-and-communications/lti-systems', 'math/probability/stochastic-processes'],
  tags: ['power spectral density', 'autocorrelation', 'Wiener-Khinchin', 'energy spectrum'],
  outline: [
    'Energy and power signals',
    'Autocorrelation; Wiener–Khinchin',
    'Random signals through LTI systems',
  ],
})
