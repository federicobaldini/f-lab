import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Drawing Machine Elements',
  summary: 'Representing threads, fasteners, shaft–hub joints, welds, bearings, seals and transmissions.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/technical-drawing/tolerances-and-fits'],
  tags: ['thread', 'fastener', 'bearing', 'weld symbol', 'shaft-hub connection'],
  outline: [
    'Threads and bolts; strength classes',
    'Keys, splines, rings; welds and adhesives',
    'Bearings, seals, gears, belts, chains',
  ],
})
