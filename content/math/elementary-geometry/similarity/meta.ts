import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Similarity and Thales’ Theorem',
  summary:
    'Proportional segments cut by parallels (the intercept theorem), similar triangles and their criteria, and how lengths, areas and volumes scale.',
  level: 'introductory',
  status: 'planned',
  order: 7,
  prerequisites: ['math/elementary-geometry/area-and-pythagoras'],
  tags: ['similarity', 'intercept theorem', 'Thales theorem', 'similar triangles', 'proportion'],
  outline: [
    'Intercept theorem via areas; incommensurability and the need for real ratios',
    'Similarity criteria AA, SAS, SSS',
    'Similar right triangles; Pythagoras again by similarity',
    'Ratios of perimeters, areas and volumes under scaling',
    'Angle bisector theorem; geometric mean',
  ],
})
