import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Machine Design: An Overview',
  summary: 'How to size a component so that it survives static and cyclic loads with a known margin.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['machine design', 'fatigue', 'stress concentration', 'machine elements'],
  outline: [
    'Central question: making parts that do not break',
    'History: from Wöhler’s railway axles to modern fatigue design',
    'Map of the subject',
  ],
})
