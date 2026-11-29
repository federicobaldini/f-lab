import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Serial Communication Protocols',
  summary: 'UART, SPI, I²C, 1-Wire and USB.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/digital-systems-design/microcontrollers'],
  tags: ['UART', 'SPI', 'I2C', 'USB', 'serial bus'],
  outline: [
    'UART framing',
    'SPI and I²C',
    '1-Wire and USB overview',
  ],
})
