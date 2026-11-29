import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Processors for Signal Processing',
  summary: 'Superscalar and VLIW parallelism, DSP architectures and when to use them over general-purpose processors.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/computer-architecture/pipelining'],
  tags: ['DSP', 'VLIW', 'superscalar', 'MAC unit'],
  outline: [
    'Instruction-level parallelism: superscalar and VLIW',
    'DSP features: MAC, addressing modes',
    'Choosing between MCU, DSP, FPGA',
  ],
})
