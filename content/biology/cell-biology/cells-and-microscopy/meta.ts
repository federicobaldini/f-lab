import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cells and Microscopy',
  summary: 'Prokaryotic and eukaryotic cells, viruses, cell size and shape, and how light and electron microscopes resolve them.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['physics/waves-and-optics/optical-instruments'],
  tags: ['cell', 'prokaryote', 'eukaryote', 'microscopy', 'resolution'],
  outline: [
    'Cell theory; prokaryotes, eukaryotes, viruses',
    'Light, fluorescence and electron microscopy; resolution limits',
    'Surface-to-volume ratio and the size of cells',
  ],
})
