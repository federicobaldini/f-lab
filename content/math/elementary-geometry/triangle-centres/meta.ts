import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Remarkable Points of a Triangle',
  summary:
    'Why the perpendicular bisectors, angle bisectors, medians and altitudes of a triangle are each concurrent, and how circumcentre, centroid and orthocentre lie on the Euler line.',
  level: 'introductory',
  status: 'planned',
  order: 8,
  prerequisites: ['math/elementary-geometry/circles', 'math/elementary-geometry/similarity'],
  tags: ['circumcentre', 'incentre', 'centroid', 'orthocentre', 'Euler line', 'nine-point circle'],
  outline: [
    'Circumcentre and circumscribed circle',
    'Incentre and inscribed circle',
    'Centroid and the 2:1 division of medians',
    'Orthocentre',
    'Euler line and the nine-point circle (interactive)',
  ],
})
