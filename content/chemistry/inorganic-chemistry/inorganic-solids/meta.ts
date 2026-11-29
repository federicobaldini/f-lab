import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Structures of Inorganic Solids',
  summary: 'Close packing, ionic structure types, lattice enthalpy and the Born–Haber cycle, covalent and molecular solids.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['chemistry/general-chemistry/ionic-and-metallic-bonding', 'physics/condensed-matter/crystal-lattices'],
  tags: ['crystal structure', 'lattice enthalpy', 'Born-Haber cycle', 'structure type'],
  outline: [
    'Close packing and holes; structure types',
    'Lattice enthalpy; Born–Mayer; Kapustinskii',
    'Solubility trends; defects and alloys',
  ],
})
