import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Free Electron Gas',
  summary: 'The Sommerfeld model of metals: Fermi energy, density of states, heat capacity and conductivity.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/statistical-mechanics/quantum-statistics'],
  tags: ['free electron model', 'Fermi energy', 'density of states', 'Drude model'],
  outline: [
    'Drude model and its failures',
    'Sommerfeld model; density of states',
    'Electronic heat capacity',
  ],
})
