import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fermi–Dirac and Bose–Einstein Statistics',
  summary: 'Occupation numbers for fermions and bosons, the Fermi energy, the Sommerfeld expansion and the classical limit.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['physics/statistical-mechanics/grand-canonical-ensemble', 'physics/quantum-mechanics/identical-particles'],
  tags: ['Fermi-Dirac', 'Bose-Einstein', 'Fermi energy', 'Sommerfeld expansion'],
  outline: [
    'Occupation numbers; FD and BE distributions',
    'Degenerate Fermi gas; electrons in metals; Sommerfeld expansion',
    'Classical limit',
  ],
})
