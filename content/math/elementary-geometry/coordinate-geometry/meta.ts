import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Coordinate Geometry',
  summary:
    'Geometry with coordinates: distance, lines and their equations, parallelism and perpendicularity, distance from a point to a line, and circles.',
  level: 'introductory',
  status: 'planned',
  order: 14,
  prerequisites: ['math/elementary-geometry/similarity', 'math/elementary-mathematics/functions-and-graphs'],
  tags: ['coordinate geometry', 'analytic geometry', 'equation of a line', 'slope', 'equation of a circle'],
  outline: [
    'Distance formula as Pythagoras',
    'Equations of a line; slope; parallel and perpendicular lines',
    'Intersection of lines as a linear system',
    'Distance from a point to a line',
    'Equation of a circle; circle–line intersection and tangents',
    'Proving synthetic theorems with coordinates',
  ],
})
