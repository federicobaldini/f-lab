import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Shafts',
  summary: 'Loads from gears and pulleys, combined stresses, fatigue checks and deflection limits.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/machine-design/fatigue', 'engineering/mechanisms-and-machines/gears'],
  tags: ['shaft design', 'combined stress', 'critical speed'],
  outline: [
    'Loads from transmission elements',
    'Static and fatigue verification',
    'Deflection and critical speed',
  ],
})
