import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fourier Analysis: An Overview',
  summary: 'Why sines and cosines diagonalise translation-invariant problems, and how one idea yields Fourier series, transforms, sampling and the FFT.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['Fourier analysis', 'Fourier series', 'Fourier transform'],
  outline: [
    'Central question: writing a signal as a superposition of frequencies',
    'History: from Fourier’s heat equation to signal processing',
    'Map of the subject',
  ],
})
