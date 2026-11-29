import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linear Programming and the Simplex Method',
  summary: 'Geometry of LPs, vertices and bases, and the simplex algorithm.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/optimization/modelling', 'math/linear-algebra/bases-and-dimension'],
  tags: ['linear programming', 'simplex method', 'feasible region', 'basic solution'],
  outline: [
    'Geometric solution in 2D; figure: moving the objective line',
    'Basic feasible solutions = vertices',
    'Simplex algorithm; degeneracy',
  ],
})
