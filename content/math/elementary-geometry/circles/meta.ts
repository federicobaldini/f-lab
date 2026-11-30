import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Circles',
  summary:
    'Chords, arcs and tangents, the inscribed angle theorem and its consequences (Thales’ theorem, cyclic quadrilaterals), and the power of a point.',
  level: 'introductory',
  status: 'planned',
  order: 5,
  prerequisites: ['math/elementary-geometry/parallel-lines'],
  tags: ['circle', 'chord', 'tangent', 'inscribed angle', 'cyclic quadrilateral', 'power of a point'],
  outline: [
    'Circle, chord, arc, sector; perpendicular bisector of a chord passes through the centre',
    'Tangent line perpendicular to the radius; tangents from an external point',
    'Inscribed and central angles; angle in a semicircle',
    'Cyclic quadrilaterals: opposite angles supplementary',
    'Intersecting chords, secants and tangents; power of a point',
  ],
})
