import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Gas and Liquid Chromatography',
  summary: 'Columns, stationary phases, injectors and detectors for GC and HPLC; gradient elution.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['chemistry/analytical-chemistry/chromatography'],
  tags: ['gas chromatography', 'HPLC', 'reversed phase', 'gradient elution', 'detector'],
  outline: [
    'GC: columns, temperature programming, detectors',
    'HPLC: normal and reversed phase, gradients',
    'Method development',
  ],
})
