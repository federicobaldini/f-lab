import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Seismic Waves and Earth’s Interior',
  summary: 'Body and surface waves, rays and travel times, the velocity structure of the interior and earthquakes.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/continuum-mechanics/elastic-waves'],
  tags: ['seismology', 'seismic waves', 'surface waves', 'earthquake', 'Earth interior'],
  outline: [
    'Body and surface waves; wavefronts and rays',
    'Velocity and density profiles; core and mantle',
    'Earthquakes: sources and energy',
  ],
})
