import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Computer Architecture: An Overview',
  summary: 'How instructions are executed by hardware, and how pipelining and memory hierarchies make it fast.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['computer architecture', 'processor', 'pipeline', 'instruction set'],
  outline: [
    'Central question: turning instructions into hardware actions',
    'History: from early computers to RISC and ARM',
    'Map of the subject',
  ],
})
