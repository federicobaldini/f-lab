import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Orthographic Projection and Sections',
  summary: 'First- and third-angle projection, true shape, auxiliary views, sections and intersections of solids.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/technical-drawing/geometric-constructions'],
  tags: ['orthographic projection', 'section view', 'auxiliary view', 'descriptive geometry'],
  outline: [
    'Projection of points, lines, planes; first and third angle',
    'True shape by rotation; auxiliary views',
    'Sections and interpenetration of solids',
  ],
})
