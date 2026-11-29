import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Development Processes',
  summary: 'Feasibility, requirements, design, implementation, testing and maintenance; waterfall, evolutionary, spiral and agile models.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['engineering/programming/object-oriented-programming'],
  tags: ['software process', 'waterfall', 'spiral model', 'agile', 'testing'],
  outline: [
    'Phases and quality factors',
    'Waterfall, evolutionary, spiral (Boehm)',
    'Extreme programming and agile; risk analysis',
  ],
})
