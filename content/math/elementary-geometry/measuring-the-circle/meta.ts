import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Circumference, Area and π',
  summary:
    'The length of a circle and the area of a disc, Archimedes’ method of inscribed and circumscribed polygons, π as a constant ratio, arc length and radians.',
  level: 'introductory',
  status: 'planned',
  order: 10,
  prerequisites: ['math/elementary-geometry/circles', 'math/elementary-geometry/similarity'],
  tags: ['pi', 'circumference', 'area of a circle', 'Archimedes', 'radian', 'sector'],
  outline: [
    'All circles are similar: the ratio circumference/diameter is constant',
    'Archimedes’ polygon bounds for π (interactive)',
    'Area of the disc from the circumference',
    'Arcs, sectors and segments; degrees and radians',
  ],
})
