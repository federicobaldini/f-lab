import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Heat Equation',
  summary: 'Diffusion, the maximum principle, the fundamental solution and solution by Fourier series.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/partial-differential-equations/classification', 'math/fourier-analysis/fourier-series'],
  tags: ['heat equation', 'diffusion', 'maximum principle', 'heat kernel'],
  outline: [
    'Derivation; maximum principle',
    'Separation of variables on an interval',
    'Heat kernel on the line',
  ],
})
