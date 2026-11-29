import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Steam, Water and Compressed-Air Utilities',
  summary: 'Steam and condensate networks, evaporators, water supply networks and compressed-air systems.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/industrial-plants/plant-economics', 'engineering/fluid-mechanics/pipe-networks-and-pumps'],
  tags: ['steam distribution', 'compressed air', 'water supply', 'multiple-effect evaporation'],
  outline: [
    'Steam and condensate networks; multiple-effect evaporation',
    'Water supply with tanks and autoclaves',
    'Compressed-air production and distribution',
  ],
})
