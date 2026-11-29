import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Third Law',
  summary: 'Nernst’s and Planck’s statements, absolute entropy and the behaviour of matter as T → 0.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['physics/thermodynamics/thermodynamic-potentials'],
  tags: ['third law', 'Nernst theorem', 'absolute zero', 'absolute entropy'],
  outline: [
    'Nernst and Planck formulations',
    'Consequences: heat capacities and expansion coefficients vanish; unattainability of 0 K',
  ],
})
