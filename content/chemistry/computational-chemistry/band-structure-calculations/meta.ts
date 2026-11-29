import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electronic Structure of Crystals in Practice',
  summary: 'Tight binding and plane-wave calculations of band structures and densities of states, with carbon materials as examples.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['chemistry/computational-chemistry/ab-initio-methods', 'physics/condensed-matter/band-theory'],
  tags: ['band structure', 'tight binding', 'density of states', 'plane waves', 'graphene'],
  outline: [
    'Tight binding in 1D, 2D, 3D',
    'Plane-wave DFT; k-point sampling',
    'Carbyne, graphene, nanotubes, diamond',
  ],
})
