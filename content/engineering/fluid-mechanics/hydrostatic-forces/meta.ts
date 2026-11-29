import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Hydrostatic Forces and Floating Bodies',
  summary: 'Forces on plane and curved surfaces, buoyancy and the stability of floating bodies.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/continuum-mechanics/hydrostatics'],
  tags: ['hydrostatic force', 'centre of pressure', 'buoyancy', 'metacentre'],
  outline: [
    'Forces on plane surfaces; centre of pressure',
    'Curved surfaces',
    'Floating stability; metacentre',
  ],
})
