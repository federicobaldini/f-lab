import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Snubbers and Thermal Design',
  summary: 'Snubber circuits and heat-sink design.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/power-electronics/dc-dc-converters', 'engineering/applied-thermodynamics/conduction'],
  tags: ['snubber', 'heat sink', 'thermal resistance'],
  outline: [
    'RC and RCD snubbers',
    'Thermal resistance networks; heat sinks',
  ],
})
