import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Human Anatomy',
  summary: 'Terminology, planes and axes, and the circulatory, lymphatic, respiratory, digestive, urinary, endocrine and musculoskeletal systems.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['biology/histology-and-anatomy/comparative-anatomy'],
  tags: ['human anatomy', 'organ system', 'anatomical terminology'],
  outline: [
    'Terminology, planes and axes',
    'Circulatory, lymphatic, respiratory, digestive systems',
    'Urinary, endocrine, skeletal and muscular systems',
  ],
})
