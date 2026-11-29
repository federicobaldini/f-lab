import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Optimisation on Graphs',
  summary: 'Minimum spanning trees, shortest paths, maximum flow and minimum-cost flow.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/optimization/modelling', 'engineering/algorithms-and-data-structures/complexity'],
  tags: ['minimum spanning tree', 'shortest path', 'maximum flow', 'Dijkstra', 'network flow'],
  outline: [
    'Kruskal and Prim',
    'Dijkstra and Bellman–Ford',
    'Max-flow min-cut; min-cost flow',
  ],
})
