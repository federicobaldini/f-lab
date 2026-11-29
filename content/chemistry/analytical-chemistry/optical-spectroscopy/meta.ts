import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Analytical Spectroscopy',
  summary: 'Beer–Lambert law and its limits, UV-Vis instrumentation, fluorescence, and atomic absorption and emission.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['chemistry/analytical-chemistry/analytical-process', 'physics/atomic-and-molecular-physics/radiative-transitions'],
  tags: ['Beer-Lambert law', 'spectrophotometer', 'atomic absorption', 'fluorescence', 'ICP'],
  outline: [
    'Beer–Lambert; deviations; photometric error',
    'Sources, monochromators, detectors',
    'Atomic absorption and emission; flame, furnace, plasma',
  ],
})
