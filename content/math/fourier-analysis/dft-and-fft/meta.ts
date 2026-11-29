import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The DFT and the FFT',
  summary: 'The discrete Fourier transform as a change of basis in ℂᴺ and the Cooley–Tukey algorithm that computes it in O(N log N).',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['math/fourier-analysis/sampling', 'math/linear-algebra/inner-product-spaces'],
  tags: ['DFT', 'FFT', 'Cooley-Tukey', 'circular convolution'],
  outline: [
    'DFT matrix; circular convolution',
    'Radix-2 FFT',
    'Spectral leakage and windowing',
  ],
})
