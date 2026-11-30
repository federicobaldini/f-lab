import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Ruler and Compass Constructions',
  summary:
    'What can be constructed with straightedge and compass: the basic constructions, constructible lengths, regular polygons, and why the three classical problems are impossible.',
  level: 'introductory',
  status: 'planned',
  order: 9,
  prerequisites: ['math/elementary-geometry/triangle-centres'],
  tags: ['ruler and compass', 'construction', 'constructible number', 'squaring the circle', 'angle trisection'],
  outline: [
    'Rules of the game; copying segments and angles, bisectors, perpendiculars, parallels',
    'Constructing sums, products, quotients and square roots of lengths',
    'Regular polygons: triangle, square, pentagon, hexagon',
    'Doubling the cube, trisecting the angle, squaring the circle: statements of impossibility (proofs deferred)',
  ],
})
