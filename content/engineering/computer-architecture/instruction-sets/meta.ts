import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Instruction Set Architectures',
  summary: 'Hierarchical organisation of computers, instruction formats, addressing modes, and RISC vs CISC.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/digital-logic/synchronous-networks', 'engineering/programming/computer-basics'],
  tags: ['instruction set', 'RISC', 'CISC', 'addressing mode', 'DLX'],
  outline: [
    'Levels of a computer; evolution of technology',
    'Instruction formats and addressing modes',
    'RISC vs CISC; the DLX and ARM ISAs',
  ],
})
