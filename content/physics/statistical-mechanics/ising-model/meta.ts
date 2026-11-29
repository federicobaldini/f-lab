import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Ising Model',
  summary: 'Phase transitions from interactions: the Ising model, mean-field theory and Monte Carlo simulation.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['physics/statistical-mechanics/canonical-ensemble', 'math/probability/monte-carlo'],
  tags: ['Ising model', 'mean field', 'phase transition', 'Metropolis algorithm'],
  outline: [
    'Ising model; 1D exact solution',
    'Mean-field theory; spontaneous magnetisation',
    'Metropolis Monte Carlo; figure: 2D Ising lattice across T_c',
  ],
})
