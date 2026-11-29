import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Crystal Lattices',
  summary: 'Bravais lattices, unit cells, close packing, the reciprocal lattice and non-periodic order (quasicrystals, amorphous solids).',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/linear-algebra/bases-and-dimension'],
  tags: ['Bravais lattice', 'reciprocal lattice', 'unit cell', 'quasicrystal', 'amorphous solid'],
  outline: [
    'Bravais lattices; unit cells; close packing',
    'Reciprocal lattice; Brillouin zone',
    'Quasicrystals, amorphous solids, carbon allotropes',
  ],
})
