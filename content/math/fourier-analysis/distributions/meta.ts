import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Distributions and the Dirac Delta',
  summary: 'Test functions and distributions, the delta, derivatives of jumps, and Fourier transforms of constants, steps and periodic signals.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/fourier-analysis/fourier-transform'],
  tags: ['distribution', 'Dirac delta', 'Heaviside step', 'tempered distribution'],
  outline: [
    'Test functions; distributions and their derivatives',
    'Delta, step, principal value',
    'Fourier transform of tempered distributions; Dirac comb',
  ],
})
