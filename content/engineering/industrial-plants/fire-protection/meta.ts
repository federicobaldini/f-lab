import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fire Protection Systems',
  summary: 'Sprinkler and hydrant systems, extinguishing agents and fire detection.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/industrial-plants/steam-and-water-utilities'],
  tags: ['fire protection', 'sprinkler', 'fire detection'],
  outline: [
    'Hydrants and sprinklers',
    'Gas, foam and water systems',
    'Detection',
  ],
})
