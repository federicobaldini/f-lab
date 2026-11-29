import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Biomes and Marine Ecology',
  summary: 'Terrestrial biomes, aquatic ecosystems and the physical ocean that shapes marine life.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['biology/ecology/ecosystems'],
  tags: ['biome', 'marine ecology', 'ocean currents', 'larval dispersal'],
  outline: [
    'Terrestrial biomes',
    'Ocean basins, water masses, currents, tides',
    'Marine populations: dispersal, recruitment, patchiness',
  ],
})
