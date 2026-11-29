import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Classical Tests',
  summary: 'Perihelion precession of Mercury, deflection of light and gravitational redshift.',
  level: 'graduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/general-relativity/schwarzschild'],
  tags: ['perihelion precession', 'light deflection', 'gravitational redshift'],
  outline: [
    'Orbits in Schwarzschild; perihelion precession',
    'Null geodesics; light deflection',
    'Redshift measurements',
  ],
})
