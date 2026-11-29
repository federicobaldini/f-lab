import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Innate Immunity',
  summary: 'Barriers, complement, phagocytosis, pattern recognition and reactive oxygen species.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/immunology-and-pathology/inflammation-and-repair'],
  tags: ['innate immunity', 'complement', 'phagocytosis', 'pattern recognition'],
  outline: [
    'Barriers and complement',
    'Phagocytes; ROS and NO',
    'Pattern-recognition receptors',
  ],
})
