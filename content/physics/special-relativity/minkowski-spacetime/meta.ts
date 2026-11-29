import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Minkowski Spacetime',
  summary: 'The interval, light cones and causality, and Minkowski diagrams of the relativistic effects.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/special-relativity/lorentz-transformation'],
  tags: ['Minkowski spacetime', 'spacetime interval', 'light cone', 'causality'],
  outline: [
    'Invariant interval; light cone; causal structure',
    'Minkowski diagrams; figure: boosting the axes',
    'Twin paradox',
  ],
})
