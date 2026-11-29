import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Casting',
  summary: 'Patterns and allowances, solidification and risering, expendable and permanent mould processes; steelmaking.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/materials-engineering/solidification'],
  tags: ['casting', 'foundry', 'die casting', 'riser', 'investment casting'],
  outline: [
    'Steelmaking and continuous casting',
    'Patterns, cores, shrinkage; risers (Chvorinov)',
    'Sand, investment and die casting',
  ],
})
