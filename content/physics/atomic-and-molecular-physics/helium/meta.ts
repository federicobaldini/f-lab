import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Helium and the Exchange Interaction',
  summary: 'Two-electron atoms, ortho- and para-helium, Coulomb and exchange integrals.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/quantum-mechanics/identical-particles', 'physics/quantum-mechanics/time-independent-perturbation'],
  tags: ['helium', 'exchange interaction', 'parahelium', 'orthohelium'],
  outline: [
    'Ground state; variational estimate',
    'Ortho and para states; exchange integral',
  ],
})
