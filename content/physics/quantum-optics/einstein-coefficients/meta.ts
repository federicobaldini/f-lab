import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Absorption, Emission and the Einstein Coefficients',
  summary: 'Spontaneous and stimulated emission, the Einstein relations and the principle of the laser.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/statistical-mechanics/blackbody-and-phonons', 'physics/atomic-and-molecular-physics/radiative-transitions'],
  tags: ['Einstein coefficients', 'stimulated emission', 'laser', 'population inversion'],
  outline: [
    'A and B coefficients from detailed balance',
    'Population inversion and the laser',
  ],
})
