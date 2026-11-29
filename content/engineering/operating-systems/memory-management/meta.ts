import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Memory Management',
  summary: 'Address binding, contiguous allocation and fragmentation, paging and segmentation.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/operating-systems/os-structure', 'engineering/computer-architecture/memory-systems'],
  tags: ['paging', 'segmentation', 'fragmentation', 'address translation'],
  outline: [
    'Logical vs physical addresses; binding',
    'Contiguous allocation; fragmentation',
    'Paging, page tables, TLB; segmentation',
  ],
})
