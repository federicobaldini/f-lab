import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Lattice Vibrations',
  summary: 'Normal modes of a crystal, acoustic and optical branches, and phonons.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/condensed-matter/crystal-lattices', 'physics/analytical-mechanics/small-oscillations'],
  tags: ['phonon', 'lattice vibrations', 'dispersion relation', 'acoustic branch'],
  outline: [
    'Monatomic and diatomic chains; dispersion',
    'Acoustic and optical branches; phonons',
    'Thermal properties (link to Debye)',
  ],
})
