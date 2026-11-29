import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Fatigue',
  summary: 'S–N curves, mean-stress effects (Goodman, Haigh), notch, size and surface effects, and variable-amplitude loading (Miner).',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/machine-design/static-strength', 'engineering/materials-engineering/mechanical-testing'],
  tags: ['fatigue', 'Wöhler curve', 'Goodman diagram', 'Miner rule', 'endurance limit'],
  outline: [
    'S–N curves and endurance limit',
    'Mean stress: Goodman, Haigh, Smith; figure: Haigh diagram',
    'Notch sensitivity; size and finish; Miner’s rule',
  ],
})
