import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Radiation from Currents',
  summary: 'Vector potential, the field of a current element, near and far field, dipoles and arrays.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/electromagnetic-engineering/phasor-maxwell'],
  tags: ['radiation', 'Hertzian dipole', 'far field', 'antenna array', 'vector potential'],
  outline: [
    'Vector potential solution',
    'Elementary dipole; near and far field',
    'Half-wave dipole; arrays and array factor; figure: array pattern',
  ],
})
