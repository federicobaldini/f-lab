import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electrochemistry',
  summary: 'Galvanic cells, standard reduction potentials, the Nernst equation, batteries, fuel cells, electrolysis and corrosion.',
  level: 'undergraduate',
  status: 'planned',
  order: 12,
  prerequisites: ['chemistry/general-chemistry/chemical-equilibrium'],
  tags: ['electrochemistry', 'Nernst equation', 'galvanic cell', 'electrolysis', 'battery'],
  outline: [
    'Galvanic cells; standard potentials; ΔG = −nFE',
    'Nernst equation',
    'Batteries, fuel cells, electrolysis, corrosion',
  ],
})
