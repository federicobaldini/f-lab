import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Time-Dependent Perturbation Theory',
  summary: 'The interaction picture, transition amplitudes, harmonic perturbations, Fermi’s golden rule and the sudden approximation.',
  level: 'undergraduate',
  status: 'planned',
  order: 13,
  prerequisites: ['physics/quantum-mechanics/time-independent-perturbation'],
  tags: ['time-dependent perturbation', 'Fermi golden rule', 'transition probability', 'sudden approximation'],
  outline: [
    'Dyson series; first-order transitions',
    'Periodic perturbations; Fermi’s golden rule',
    'Sudden and adiabatic approximations',
  ],
})
