import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Conic Sections',
  summary:
    'Ellipse, parabola and hyperbola as sections of a cone and as loci defined by foci and directrices, their canonical equations, and their reflective properties.',
  level: 'introductory',
  status: 'planned',
  order: 15,
  prerequisites: ['math/elementary-geometry/coordinate-geometry'],
  tags: ['conic section', 'ellipse', 'parabola', 'hyperbola', 'focus', 'directrix', 'eccentricity'],
  outline: [
    'Sections of a double cone (interactive)',
    'Loci: ellipse and hyperbola by foci, parabola by focus and directrix',
    'Canonical equations; eccentricity',
    'Reflective properties and applications (mirrors, orbits)',
    'Dandelin spheres: why the two definitions agree',
  ],
})
