import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Trigonometry',
  summary:
    'Sine, cosine and tangent of an angle, from right triangles to the unit circle; the fundamental identities, addition formulas, the laws of sines and cosines, and solving triangles.',
  level: 'introductory',
  status: 'planned',
  order: 11,
  prerequisites: ['math/elementary-geometry/similarity', 'math/elementary-geometry/measuring-the-circle'],
  tags: ['trigonometry', 'sine', 'cosine', 'tangent', 'law of sines', 'law of cosines', 'unit circle'],
  outline: [
    'Trigonometric ratios in right triangles via similarity',
    'Unit circle and angles of any size; sin² + cos² = 1',
    'Graphs of sine, cosine and tangent',
    'Addition and double-angle formulas (geometric proof)',
    'Law of sines, law of cosines; solving triangles',
    'Elementary trigonometric equations',
  ],
})
