import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Pipelining',
  summary: 'Pipelined execution, structural, data and control hazards, forwarding and branch handling.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/computer-architecture/datapath-and-control'],
  tags: ['pipeline', 'hazard', 'forwarding', 'branch prediction', 'stall'],
  outline: [
    'Five-stage pipeline; figure: instructions flowing through stages',
    'Hazards; forwarding and stalls',
    'Branch handling; overview of advanced architectures',
  ],
})
