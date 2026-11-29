import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Topological Spaces',
  summary: 'Open sets, bases, continuity, compactness, connectedness and separation without a metric.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/multivariable-calculus/metric-spaces'],
  tags: ['topology', 'topological space', 'compactness', 'Hausdorff', 'continuity'],
  outline: [
    'Topologies, bases, subspace and product topology',
    'Continuity, homeomorphisms; compactness and connectedness',
    'Hausdorff spaces; non-metrisable examples',
  ],
})
