import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Optimisation: An Overview',
  summary: 'How to model a decision as an optimisation problem, and which problems efficient algorithms can solve exactly.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['optimisation', 'linear programming', 'operations research'],
  outline: [
    'Central question: choosing the best among very many alternatives',
    'History: from Kantorovich and Dantzig to integer and network optimisation',
    'Map of the subject',
  ],
})
