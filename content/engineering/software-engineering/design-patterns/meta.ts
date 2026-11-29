import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Design Patterns',
  summary: 'Recurring solutions in object-oriented design: creational, structural and behavioural patterns.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/software-engineering/design-principles'],
  tags: ['design patterns', 'observer', 'factory', 'strategy', 'adapter'],
  outline: [
    'Creational: factory, singleton, builder',
    'Structural: adapter, composite, decorator',
    'Behavioural: observer, strategy, template method',
  ],
})
