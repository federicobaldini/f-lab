import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Geometric Transformations',
  summary:
    'Isometries (translations, rotations, reflections, glide reflections), dilations and similarities, and how congruence and similarity become statements about transformations.',
  level: 'introductory',
  status: 'planned',
  order: 12,
  prerequisites: ['math/elementary-geometry/similarity'],
  tags: ['isometry', 'translation', 'rotation', 'reflection', 'dilation', 'homothety', 'symmetry'],
  outline: [
    'Isometries; every isometry of the plane is a composition of at most three reflections',
    'Classification: translation, rotation, reflection, glide reflection',
    'Dilations (homotheties) and similarities',
    'Symmetries of figures; frieze patterns (preview of groups)',
  ],
})
