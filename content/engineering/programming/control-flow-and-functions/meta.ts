import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Control Flow, Functions and Recursion',
  summary: 'Structured programming, functions and procedures, parameter passing and recursion.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/programming/types-and-expressions'],
  tags: ['control flow', 'function', 'recursion', 'parameter passing'],
  outline: [
    'Selection and iteration; structured programming',
    'Functions and procedures; by-value and by-reference parameters',
    'Recursion vs iteration',
  ],
})
