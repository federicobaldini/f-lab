import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Crystal and Ligand Field Theory',
  summary: 'd-orbital splitting, the spectrochemical series, high- and low-spin complexes, CFSE, Jahn–Teller distortion, colour and magnetism; the MO view.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['chemistry/inorganic-chemistry/coordination-compounds', 'math/group-theory/representations'],
  tags: ['crystal field theory', 'ligand field', 'spectrochemical series', 'Jahn-Teller', 'CFSE'],
  outline: [
    'Octahedral, tetrahedral, square-planar splitting; figure: d-orbital energies vs Δ',
    'High and low spin; CFSE; magnetism; colour',
    'MO description; σ and π bonding',
  ],
})
