import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Object-Oriented Analysis with UML',
  summary: 'Class diagrams, responsibilities and relationships, and dynamic models with sequence and state diagrams.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/software-engineering/requirements'],
  tags: ['UML', 'class diagram', 'sequence diagram', 'state diagram'],
  outline: [
    'Classes, responsibilities, associations, inheritance',
    'Sequence diagrams',
    'State diagrams',
  ],
})
