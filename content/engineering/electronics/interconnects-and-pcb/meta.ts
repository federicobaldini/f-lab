import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Interconnects, PCB and Packaging',
  summary: 'On-chip and board interconnects as RC and transmission lines, reflections, decoupling, layout and thermal design.',
  level: 'undergraduate',
  status: 'planned',
  order: 13,
  prerequisites: ['engineering/electromagnetic-engineering/transmission-lines', 'engineering/electronics/cmos-logic'],
  tags: ['interconnect', 'signal integrity', 'PCB', 'decoupling capacitor', 'packaging'],
  outline: [
    'Distributed RC delay; lumped vs distributed',
    'Reflections and termination',
    'Decoupling, layout, multilayer PCBs, thermal design',
  ],
})
