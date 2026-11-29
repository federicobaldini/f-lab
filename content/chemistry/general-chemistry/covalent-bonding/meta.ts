import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Covalent Bonding and Molecular Geometry',
  summary: 'Lewis structures and formal charge, VSEPR geometry, valence-bond hybridisation, resonance and molecular-orbital theory.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['chemistry/general-chemistry/periodic-table'],
  tags: ['Lewis structure', 'VSEPR', 'hybridisation', 'resonance', 'molecular orbital theory'],
  outline: [
    'Lewis structures; formal charge; nomenclature',
    'VSEPR geometry; polarity and dipole moments',
    'Hybridisation (sp, sp², sp³); resonance; MO theory and the paramagnetism of O₂',
  ],
})
