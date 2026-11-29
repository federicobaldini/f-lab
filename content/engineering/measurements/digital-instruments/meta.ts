import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Digital Instruments',
  summary: 'Counters and time–frequency measurement, digital oscilloscopes, spectrum analysers and acquisition systems.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/measurements/electrical-measurements', 'engineering/electronics/data-converters', 'math/fourier-analysis/dft-and-fft'],
  tags: ['digital oscilloscope', 'spectrum analyser', 'frequency counter', 'virtual instrument'],
  outline: [
    'Frequency and time measurement; reciprocal counters',
    'Digital oscilloscope: sampling, trigger, equivalent time',
    'Superheterodyne and FFT spectrum analysers; leakage and windows',
  ],
})
