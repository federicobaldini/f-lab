import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Root Locus',
  summary: 'How closed-loop poles move as the loop gain varies, and the rules for sketching the locus.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/control-systems/feedback-stability'],
  tags: ['root locus', 'closed-loop poles', 'gain'],
  outline: [
    'Definition; angle and magnitude conditions',
    'Sketching rules',
    'Design by root locus',
  ],
})
