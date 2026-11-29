import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Nonlinear Dynamics and Chaos',
  summary: 'Maps and flows, bifurcations, the logistic map and sensitive dependence on initial conditions.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/complex-systems/modelling'],
  tags: ['chaos', 'logistic map', 'bifurcation', 'Lyapunov exponent', 'attractor'],
  outline: [
    'Discrete maps; logistic map and period doubling',
    'Bifurcations of flows',
    'Lyapunov exponents; strange attractors',
  ],
})
