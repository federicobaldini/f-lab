import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Smooth Manifolds',
  summary: 'Charts, atlases, smooth maps, tangent vectors as derivations and the tangent bundle.',
  level: 'graduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/multivariable-calculus/implicit-function-theorem', 'math/functional-analysis/topological-spaces'],
  tags: ['manifold', 'chart', 'tangent space', 'tangent bundle'],
  outline: [
    'Charts and atlases; examples (spheres, tori)',
    'Tangent vectors as derivations; pushforward',
    'Vector fields and their flows',
  ],
})
