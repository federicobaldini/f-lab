import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Software-Defined Radio',
  summary: 'Superheterodyne receivers, I/Q demodulation and spectrum estimation with a software radio.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['engineering/signals-and-communications/analog-modulation', 'engineering/signals-and-communications/filters'],
  tags: ['software-defined radio', 'superheterodyne', 'I/Q demodulation', 'spectrum estimation'],
  outline: [
    'Superheterodyne architecture',
    'Complex baseband and I/Q demodulation',
    'Spectrum estimation and windowing; FM demodulation in software',
  ],
})
