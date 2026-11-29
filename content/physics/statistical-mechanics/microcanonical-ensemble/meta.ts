import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Microcanonical Ensemble',
  summary: 'Liouville’s theorem, the ergodic hypothesis, thermal contact and temperature as ∂S/∂E.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/statistical-mechanics/microstates-and-entropy', 'physics/analytical-mechanics/hamiltonian-mechanics'],
  tags: ['microcanonical ensemble', 'ergodic hypothesis', 'Liouville theorem'],
  outline: [
    'Phase space and Liouville’s theorem',
    'Ergodic hypothesis; equal a priori probabilities',
    'Thermal contact; temperature from entropy',
  ],
})
