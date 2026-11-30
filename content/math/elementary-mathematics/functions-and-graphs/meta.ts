import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Functions and Their Graphs',
  summary:
    'The Cartesian plane and the notion of function, with the line, the parabola and the hyperbola as first examples; reading equations and inequalities as intersections of graphs.',
  level: 'introductory',
  status: 'planned',
  order: 12,
  prerequisites: ['math/elementary-mathematics/linear-systems', 'math/elementary-mathematics/quadratic-equations'],
  tags: ['function', 'graph', 'Cartesian plane', 'linear function', 'parabola', 'hyperbola'],
  outline: [
    'Cartesian coordinates; distance and midpoint',
    'Function, domain, image, graph',
    'Linear functions: slope and intercept; y = mx + q',
    'Quadratic functions: vertex, axis, concavity',
    'y = k/x and direct and inverse proportionality',
    'Graph transformations: shifts, reflections, stretches; solving equations graphically',
  ],
})
