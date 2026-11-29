import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Unit Loads and Material Handling',
  summary: 'Packaging and unit loads, forklifts and conveyors, AGVs and AMRs.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/industrial-plants/plant-economics'],
  tags: ['material handling', 'unit load', 'AGV', 'pallet', 'conveyor'],
  outline: [
    'Packaging and pallets',
    'Forklifts and conveyors',
    'AGV and AMR: guidance, fleet sizing',
  ],
})
