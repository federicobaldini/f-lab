import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Relativistic Dynamics',
  summary: 'Energy and momentum, mass–energy equivalence, collisions, decays, the Compton effect and Mandelstam variables.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/special-relativity/four-vectors'],
  tags: ['relativistic momentum', 'mass-energy equivalence', 'invariant mass', 'Compton effect', 'Mandelstam variables'],
  outline: [
    'E² = p²c² + m²c⁴; massless particles',
    'Collisions and decays; centre-of-momentum frame; binding energy',
    'Compton effect; Mandelstam variables',
  ],
})
