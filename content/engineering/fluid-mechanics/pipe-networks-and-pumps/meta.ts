import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Pipe Systems and Pumps',
  summary: 'Sizing pipes, networks, system curves and pump operating points in series and parallel.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/fluid-mechanics/pipe-flow'],
  tags: ['pipe network', 'system curve', 'pump operating point', 'Hardy Cross'],
  outline: [
    'Pipe sizing and checks',
    'Networks; Hardy Cross',
    'System curve and pump operating point',
  ],
})
