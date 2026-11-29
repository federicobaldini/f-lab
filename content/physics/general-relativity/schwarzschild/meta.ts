import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Schwarzschild Solution and Black Holes',
  summary: 'The exterior field of a spherical mass, radial geodesics and the Schwarzschild horizon.',
  level: 'graduate',
  status: 'planned',
  order: 4,
  prerequisites: ['physics/general-relativity/einstein-equations'],
  tags: ['Schwarzschild metric', 'black hole', 'event horizon', 'Birkhoff theorem'],
  outline: [
    'Schwarzschild metric (Birkhoff)',
    'Radial geodesics; infall',
    'Horizon; black holes',
  ],
})
