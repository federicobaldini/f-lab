import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Complex Reactions and Mechanisms',
  summary: 'Reversible, parallel and consecutive reactions, the steady-state and pre-equilibrium approximations, Lindemann–Hinshelwood and chain reactions.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['chemistry/chemical-kinetics/rate-laws', 'math/differential-equations/linear-systems'],
  tags: ['steady-state approximation', 'consecutive reactions', 'Lindemann mechanism', 'chain reaction'],
  outline: [
    'Consecutive reactions: exact, steady-state and numerical solutions',
    'Pre-equilibrium; Lindemann–Hinshelwood',
    'Chain reactions; equilibrium as a kinetic balance',
  ],
})
