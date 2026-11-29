import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Power Flow',
  summary: 'Bus types, the power-flow equations, Gauss–Seidel and Newton–Raphson solutions, and DC load flow.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/power-systems/line-models', 'math/numerical-analysis/nonlinear-equations'],
  tags: ['power flow', 'load flow', 'Newton-Raphson', 'DC load flow'],
  outline: [
    'Admittance matrix; bus types',
    'Newton–Raphson load flow',
    'DC load flow',
  ],
})
