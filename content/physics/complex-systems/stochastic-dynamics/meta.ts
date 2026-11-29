import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Stochastic Dynamics',
  summary: 'Random walks, Langevin and Fokker–Planck descriptions of noisy dynamics.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/complex-systems/modelling', 'math/probability/stochastic-processes'],
  tags: ['Langevin equation', 'Fokker-Planck', 'diffusion', 'noise'],
  outline: [
    'Brownian motion and Langevin equation',
    'Fokker–Planck equation',
    'Noise-induced phenomena',
  ],
})
