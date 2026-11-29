import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Small Oscillations and Normal Modes',
  summary: 'Linearisation near a stable equilibrium, normal modes and frequencies, and parametric resonance.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/analytical-mechanics/lagrangian-mechanics', 'math/linear-algebra/spectral-theorem'],
  tags: ['normal modes', 'small oscillations', 'parametric resonance', 'coupled oscillators'],
  outline: [
    'Quadratic approximation of L near equilibrium',
    'Simultaneous diagonalisation; normal modes; coupled pendula',
    'Parametric resonance (Mathieu equation)',
  ],
})
