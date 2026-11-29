import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'How a Computer Runs a Program',
  summary: 'The von Neumann architecture, machine vs high-level languages, compilation and the role of the operating system.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: [],
  tags: ['von Neumann architecture', 'compiler', 'machine language', 'operating system'],
  outline: [
    'Von Neumann architecture',
    'Machine language, assembly, high-level languages; compilation and interpretation',
    'What the operating system provides',
  ],
})
