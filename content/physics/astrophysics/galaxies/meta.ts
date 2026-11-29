import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Galaxies and Dark Matter',
  summary: 'Hubble classification, stellar and gas content, rotation curves, active galactic nuclei and clusters.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/astrophysics/stars'],
  tags: ['galaxy', 'dark matter', 'rotation curve', 'active galactic nucleus', 'galaxy cluster'],
  outline: [
    'Hubble classification; content and dynamics',
    'Rotation curves and dark matter',
    'AGN unified model; clusters; intergalactic medium',
  ],
})
