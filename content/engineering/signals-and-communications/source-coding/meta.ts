import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Source Coding of Audio, Images and Video',
  summary: 'Entropy, differential PCM, transform coding and the principles of audio, image and video compression.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['engineering/signals-and-communications/quantisation-and-pcm', 'math/fourier-analysis/dft-and-fft'],
  tags: ['source coding', 'entropy', 'DPCM', 'transform coding', 'compression'],
  outline: [
    'Entropy and Huffman coding',
    'DPCM; low-bit-rate coding',
    'Transform coding of images and video',
  ],
})
