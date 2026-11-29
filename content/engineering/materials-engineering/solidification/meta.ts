import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Alloys, Phase Diagrams and Solidification',
  summary: 'Binary phase diagrams, the lever rule, nucleation and growth, segregation and casting defects.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/condensed-matter/surfaces-and-nucleation'],
  tags: ['phase diagram', 'lever rule', 'solidification', 'segregation'],
  outline: [
    'Phases and constituents; lever rule',
    'Nucleation and growth; microstructure',
    'Segregation and defects',
  ],
})
