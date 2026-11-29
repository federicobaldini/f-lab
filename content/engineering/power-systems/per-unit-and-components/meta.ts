import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Per-Unit System and Symmetrical Components',
  summary: 'Per-unit normalisation and the sequence method for unbalanced three-phase systems.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/power-systems/line-models', 'engineering/electrical-machines/transformers'],
  tags: ['per unit', 'symmetrical components', 'sequence networks'],
  outline: [
    'Per-unit system',
    'Fortescue transformation',
    'Sequence networks of lines, transformers, generators',
  ],
})
