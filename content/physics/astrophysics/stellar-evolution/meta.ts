import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Stellar Evolution and Compact Objects',
  summary: 'Life cycles of stars, supernovae, white dwarfs, neutron stars and black holes.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/astrophysics/stars', 'physics/statistical-mechanics/quantum-statistics'],
  tags: ['stellar evolution', 'supernova', 'white dwarf', 'neutron star', 'Chandrasekhar limit'],
  outline: [
    'Main sequence to giants',
    'Supernovae',
    'Degenerate remnants; Chandrasekhar limit; black holes',
  ],
})
