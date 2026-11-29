import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Operating Systems: An Overview',
  summary: 'How one machine runs many programs safely, and the abstractions (processes, address spaces, files) that make it possible.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['operating system', 'process', 'virtual memory', 'scheduling'],
  outline: [
    'Central question: sharing a computer among many programs',
    'History: from batch processing to time-sharing and UNIX',
    'Map of the subject',
  ],
})
