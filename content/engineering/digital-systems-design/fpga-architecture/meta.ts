import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'FPGA Architecture',
  summary: 'Logic blocks, look-up tables, routing and the design flow from description to bitstream.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/digital-logic/combinational-components'],
  tags: ['FPGA', 'look-up table', 'programmable logic', 'design flow'],
  outline: [
    'LUTs and logic blocks',
    'Interconnect and I/O',
    'Design flow: synthesis, place and route',
  ],
})
