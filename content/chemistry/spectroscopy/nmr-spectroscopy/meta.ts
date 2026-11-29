import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'NMR Spectroscopy',
  summary: 'Nuclear spins in a field, chemical shift, spin–spin coupling and the Karplus relation, relaxation, and ¹H and ¹³C spectra.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/quantum-mechanics/spin'],
  tags: ['NMR', 'chemical shift', 'spin-spin coupling', 'Karplus equation', 'relaxation'],
  outline: [
    'Spin in a field; Larmor precession; pulsed FT NMR',
    'Chemical shift; coupling; spin systems',
    'Relaxation; ¹³C; 2D methods outlook',
  ],
})
