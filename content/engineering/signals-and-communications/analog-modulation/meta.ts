import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Analog Modulation',
  summary: 'AM, product and QAM modulation, and phase and frequency modulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/signals-and-communications/spectra'],
  tags: ['AM', 'FM', 'PM', 'QAM', 'modulation'],
  outline: [
    'AM and product modulation; spectra',
    'QAM',
    'PM and FM',
  ],
})
