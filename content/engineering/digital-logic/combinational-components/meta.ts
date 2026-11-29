import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Standard Combinational Components',
  summary: 'Adders, ALUs, multiplexers, decoders, encoders, ROM and programmable logic arrays.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/digital-logic/combinational-networks'],
  tags: ['adder', 'multiplexer', 'decoder', 'ALU', 'PLA', 'ROM'],
  outline: [
    'Adders, comparators, ALUs',
    'Multiplexers, decoders, encoders; synthesis with MUX',
    'ROM, PLA, PAL; overview of FPGAs',
  ],
})
