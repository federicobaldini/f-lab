import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Functional Materials',
  summary: 'Perovskites, luminescent oxides, superconductors, ferrofluids and liquid crystals: structure and properties.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['chemistry/materials-chemistry/synthesis-routes', 'physics/condensed-matter/collective-phenomena'],
  tags: ['perovskite', 'superconductor', 'liquid crystal', 'ferrofluid', 'phosphor'],
  outline: [
    'Perovskites and scheelites',
    'Superconductors and ferrofluids',
    'Liquid crystals',
  ],
})
