import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Area and the Pythagorean Theorem',
  summary:
    'Area as an additive, invariant measure, equidecomposition of polygons, the area formulas, and Pythagoras’ theorem with Euclid’s proof and proofs by rearrangement.',
  level: 'introductory',
  status: 'planned',
  order: 6,
  prerequisites: ['math/elementary-geometry/quadrilaterals-and-polygons'],
  tags: ['area', 'equidecomposition', 'Pythagorean theorem', 'Euclid theorems'],
  outline: [
    'Properties of area; equidecomposable polygons have equal area',
    'Rectangle, parallelogram, triangle, trapezoid, polygon areas',
    'Pythagoras: rearrangement proof and Euclid’s windmill proof (interactive)',
    'Euclid’s first and second theorems on right triangles',
    'Converse of Pythagoras; Pythagorean triples',
    'Remark: every two polygons of equal area are equidecomposable (Wallace–Bolyai–Gerwien)',
  ],
})
