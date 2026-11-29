import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Resting Potential and the Nernst Equation',
  summary: 'Ion gradients, the Nernst and Goldman equations, and the resting membrane potential.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['biology/cell-biology/membranes-and-transport', 'chemistry/general-chemistry/electrochemistry'],
  tags: ['membrane potential', 'Nernst equation', 'Goldman equation', 'resting potential'],
  outline: [
    'Equilibrium potentials (Nernst)',
    'Goldman–Hodgkin–Katz equation',
    'Pumps and the steady state',
  ],
})
