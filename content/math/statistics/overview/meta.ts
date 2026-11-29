import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Statistics: An Overview',
  summary: 'How to summarise data, estimate the parameters of a model and decide whether data contradict a hypothesis.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['statistics', 'estimation', 'hypothesis testing'],
  outline: [
    'Central question: what data say about the model that produced them',
    'History: from least squares to modern inference',
    'Map of the subject',
  ],
})
