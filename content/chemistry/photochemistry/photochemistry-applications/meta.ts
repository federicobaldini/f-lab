import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Applications of Photochemistry',
  summary: 'Luminescent sensors and nanoparticles, photodynamic and photothermal therapy, vision and photoprotection, and environmental photochemistry.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['chemistry/photochemistry/quenching-and-transfer', 'chemistry/photochemistry/supramolecular-chemistry'],
  tags: ['luminescent sensor', 'photodynamic therapy', 'nanoparticles', 'photodegradation'],
  outline: [
    'Sensors and tracers; silica and metal nanoparticles',
    'Photodynamic and photothermal therapy; vision',
    'Photosmog and pollutant photodegradation',
  ],
})
