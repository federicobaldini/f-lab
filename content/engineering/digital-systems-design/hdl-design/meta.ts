import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Hardware Description with VHDL',
  summary: 'Entities and architectures, concurrent and sequential statements, synthesisable RTL, registers and finite-state machines.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/digital-systems-design/fpga-architecture', 'engineering/digital-logic/finite-state-machines'],
  tags: ['VHDL', 'RTL design', 'hardware description language', 'testbench'],
  outline: [
    'Entity and architecture; concurrent statements',
    'Processes; registers; synthesisable style',
    'FSMs in VHDL; simulation and testbenches',
  ],
})
