import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Endocrine System',
  summary: 'Hormones and their receptors, feedback control and the major glands; diabetes as an example of disrupted control.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['biology/cell-biology/cell-signalling'],
  tags: ['hormone', 'endocrine system', 'feedback control', 'insulin', 'diabetes'],
  outline: [
    'Hormone classes and mechanisms',
    'Hypothalamic–pituitary axes; negative feedback',
    'Glucose regulation and diabetes',
  ],
})
