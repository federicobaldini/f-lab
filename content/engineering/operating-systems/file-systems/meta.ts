import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'File Systems',
  summary: 'Files and directories, allocation methods and the UNIX file system.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/operating-systems/os-structure'],
  tags: ['file system', 'inode', 'directory', 'allocation'],
  outline: [
    'Logical organisation; directories',
    'Allocation methods; inodes',
    'File system calls in UNIX',
  ],
})
