import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Values, Types and Expressions',
  summary: 'Values, types, variables, constants, operators and expressions, and the binary representation behind them.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/programming/computer-basics', 'engineering/digital-logic/number-representation'],
  tags: ['type', 'variable', 'expression', 'integer overflow', 'floating point'],
  outline: [
    'Primitive types; variables and constants',
    'Operators and expressions; evaluation order',
    'Overflow and floating-point pitfalls',
  ],
})
