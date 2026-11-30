import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Binary Codes and Number Representation',
  summary: 'Positional systems, two’s complement, fixed and floating point, and codes for text and error detection.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/elementary-mathematics/powers-and-roots'],
  tags: ['binary', 'two’s complement', 'floating point', 'code', 'parity'],
  outline: [
    'Positional notation; base conversion',
    'Two’s complement; overflow',
    'IEEE 754 floating point; character codes; parity and Hamming distance',
  ],
})
