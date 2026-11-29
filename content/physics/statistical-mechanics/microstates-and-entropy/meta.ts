import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Microstates and Boltzmann Entropy',
  summary: 'Random walks, the Gaussian limit, macrostates and microstates, and S = k log W.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/thermodynamics/entropy', 'math/probability/limit-theorems'],
  tags: ['microstate', 'macrostate', 'Boltzmann entropy', 'random walk'],
  outline: [
    'Coin tosses and random walks; Gaussian limit',
    'Microstates, macrostates, S = k log W',
    'Counting states of an ideal gas',
  ],
})
