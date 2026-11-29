import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Digital Transmission',
  summary: 'Line codes, multilevel PAM, their power spectra and an overview of digital modulations.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/signals-and-communications/analog-modulation', 'engineering/signals-and-communications/quantisation-and-pcm'],
  tags: ['line code', 'PAM', 'digital modulation', 'PSK'],
  outline: [
    'Bipolar and multilevel PAM line codes',
    'Power spectra of digital signals',
    'Digital modulations: ASK, PSK, FSK, QAM',
  ],
})
