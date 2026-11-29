import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Noise and the AWGN Channel',
  summary: 'Thermal noise, noise figure, the additive white Gaussian noise channel and signal-to-noise ratio.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/signals-and-communications/spectra', 'math/probability/standard-distributions'],
  tags: ['thermal noise', 'AWGN', 'noise figure', 'signal-to-noise ratio'],
  outline: [
    'Thermal noise; noise temperature and figure',
    'AWGN model',
    'SNR after modulation',
  ],
})
