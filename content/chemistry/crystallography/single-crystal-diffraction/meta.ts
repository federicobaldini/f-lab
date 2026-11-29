import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Single-Crystal Structure Determination',
  summary: 'Crystal growth, data collection, direct methods, refinement and thermal parameters; structural databases.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/crystallography/structure-factors'],
  tags: ['single-crystal diffraction', 'direct methods', 'structure refinement', 'Cambridge Structural Database'],
  outline: [
    'Crystallisation; diffractometers and synchrotrons',
    'Direct methods and Patterson',
    'Least-squares refinement; displacement parameters; CSD',
  ],
})
