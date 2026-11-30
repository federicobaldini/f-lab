import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Quadrilaterals and Polygons',
  summary:
    'Parallelograms, rectangles, rhombi, squares and trapezoids characterised by their properties; the midpoint theorem and regular polygons.',
  level: 'introductory',
  status: 'planned',
  order: 4,
  prerequisites: ['math/elementary-geometry/parallel-lines'],
  tags: ['quadrilateral', 'parallelogram', 'trapezoid', 'polygon', 'regular polygon', 'midpoint theorem'],
  outline: [
    'Parallelograms: equivalent characterisations',
    'Rectangles, rhombi, squares as special parallelograms',
    'Trapezoids; midline theorems for triangles and trapezoids',
    'Varignon’s theorem',
    'Convex and regular polygons; interior and exterior angle sums',
  ],
})
