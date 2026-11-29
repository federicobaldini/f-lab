import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Numerical Analysis: An Overview',
  summary: 'Why computers make errors, how to tell a hard problem from a bad algorithm, and how the standard numerical methods work.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['numerical analysis', 'floating point', 'numerical methods'],
  outline: [
    'Central question: how to compute reliably with finite precision',
    'History: from hand computation to IEEE arithmetic and numerical linear algebra',
    'Map of the subject',
  ],
})
