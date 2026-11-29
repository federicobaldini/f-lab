import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electromagnetic Waves',
  summary: 'Plane EM waves from Maxwell’s equations, polarisation, energy and momentum, radiation pressure and radiation from accelerated charges.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/electromagnetism/maxwell-equations', 'physics/waves-and-optics/wave-equation'],
  tags: ['electromagnetic wave', 'polarisation', 'Poynting vector', 'radiation pressure'],
  outline: [
    'Transversality; speed of light',
    'Linear, circular, elliptical polarisation',
    'Energy, momentum, radiation pressure; radiation from accelerated charges',
    'Propagation in metals: skin depth',
  ],
})
