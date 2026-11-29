import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Time-Independent Perturbation Theory',
  summary: 'Non-degenerate and degenerate perturbation theory and lifting of degeneracies.',
  level: 'undergraduate',
  status: 'planned',
  order: 12,
  prerequisites: ['physics/quantum-mechanics/hydrogen-atom'],
  tags: ['perturbation theory', 'degeneracy', 'Stark effect'],
  outline: [
    'Non-degenerate theory to second order',
    'Degenerate theory',
    'Examples: anharmonic oscillator, Stark effect',
  ],
})
