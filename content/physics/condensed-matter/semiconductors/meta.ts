import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Semiconductors',
  summary: 'Intrinsic and doped semiconductors, carriers and the p–n junction.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/condensed-matter/band-theory'],
  tags: ['semiconductor', 'doping', 'p-n junction', 'holes', 'carrier concentration'],
  outline: [
    'Electrons and holes; intrinsic carrier density',
    'Doping; Fermi level',
    'p–n junction; diodes and photovoltaic cells',
  ],
})
