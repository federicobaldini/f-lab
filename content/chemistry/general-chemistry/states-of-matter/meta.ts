import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Intermolecular Forces and States of Matter',
  summary: 'Hydrogen bonds and van der Waals forces, gases, liquids and crystalline and amorphous solids.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['chemistry/general-chemistry/covalent-bonding', 'chemistry/general-chemistry/ionic-and-metallic-bonding'],
  tags: ['intermolecular forces', 'hydrogen bond', 'van der Waals', 'crystal structure', 'ideal gas'],
  outline: [
    'Hydrogen bonds, dipole and dispersion forces',
    'Gases, liquids and solids; close packing; ionic and molecular crystals',
    'Diffraction and Bragg’s law',
  ],
})
