import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Solid Geometry',
  summary:
    'Lines and planes in space, polyhedra and Euler’s formula, the Platonic solids, and the volumes and surface areas of prisms, pyramids, cylinders, cones and spheres via Cavalieri’s principle.',
  level: 'introductory',
  status: 'planned',
  order: 13,
  prerequisites: ['math/elementary-geometry/area-and-pythagoras', 'math/elementary-geometry/measuring-the-circle'],
  tags: ['solid geometry', 'polyhedron', 'Euler formula', 'Platonic solids', 'volume', 'Cavalieri principle', 'sphere'],
  outline: [
    'Lines and planes in space: incidence, parallelism, perpendicularity',
    'Polyhedra; Euler’s formula V − E + F = 2 for convex polyhedra',
    'The five Platonic solids and why there are no more',
    'Cavalieri’s principle; volumes of prisms, pyramids, cylinders, cones',
    'Volume and surface of the sphere (Archimedes)',
  ],
})
