import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Hydrogen Atom',
  summary: 'Central potentials, the radial equation and the hydrogen spectrum with its degeneracy.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['physics/quantum-mechanics/angular-momentum', 'physics/quantum-mechanics/one-dimensional-potentials'],
  tags: ['hydrogen atom', 'central potential', 'radial equation', 'Rydberg', 'degeneracy'],
  outline: [
    'Central potentials; radial equation',
    'Hydrogen energy levels and eigenfunctions',
    'Figure: radial probability densities',
  ],
})
