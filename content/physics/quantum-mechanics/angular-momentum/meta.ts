import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Angular Momentum',
  summary: 'Commutation relations, the spectrum of J² and J_z, orbital angular momentum and spherical harmonics.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['physics/quantum-mechanics/formalism'],
  tags: ['angular momentum', 'spherical harmonics', 'commutation relations', 'ladder operators'],
  outline: [
    'Commutation relations; spectrum by ladder operators',
    'Orbital angular momentum; spherical harmonics; parity',
  ],
})
