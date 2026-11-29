import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linear Maps and Matrices',
  summary: 'Kernel and image, the rank–nullity theorem, matrix representations and change of basis.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/linear-algebra/bases-and-dimension'],
  tags: ['linear map', 'kernel', 'image', 'rank-nullity', 'change of basis', 'isomorphism'],
  outline: [
    'Linear maps, kernel, image, isomorphisms',
    'Rank–nullity theorem; Rouché–Capelli',
    'Matrix of a map; change of basis and similar matrices',
  ],
})
