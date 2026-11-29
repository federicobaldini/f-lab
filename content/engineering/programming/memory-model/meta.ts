import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Run-Time Memory Model',
  summary: 'Activation records and the stack, pointers and arrays, dynamic allocation on the heap and memory leaks.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/programming/control-flow-and-functions'],
  tags: ['stack', 'heap', 'pointer', 'activation record', 'memory leak', 'dynamic allocation'],
  outline: [
    'Activation records; figure: the call stack during recursion',
    'Pointers, arrays and strings in C',
    'malloc/free and new/delete; leaks and dangling pointers; RAII',
  ],
})
