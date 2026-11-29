import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Input, Output and Files',
  summary: 'The stream abstraction, text and binary I/O and file access.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/programming/control-flow-and-functions'],
  tags: ['stream', 'file I/O', 'binary file', 'text file'],
  outline: [
    'Streams; standard input and output',
    'Text and binary files',
  ],
})
