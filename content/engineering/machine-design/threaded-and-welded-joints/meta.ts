import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Threaded and Welded Joints',
  summary: 'Bolt preload and joint stiffness, power screws, and static design of welded joints.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/machine-design/static-strength'],
  tags: ['bolted joint', 'preload', 'power screw', 'welded joint'],
  outline: [
    'Preload and joint diagram',
    'Power screws',
    'Fillet and butt welds',
  ],
})
