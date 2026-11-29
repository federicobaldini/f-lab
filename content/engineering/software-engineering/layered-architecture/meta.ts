import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Layered Application Design',
  summary: 'From analysis to design: implementing associations, containers, visibility, and layered applications with a data-access layer.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/software-engineering/design-patterns', 'engineering/databases/logical-design'],
  tags: ['layered architecture', 'data access layer', 'MVC', 'persistence'],
  outline: [
    'Implementing associations; containers and generic classes',
    'Layers: presentation, logic, data',
    'Data-access support; .NET/C# as an example platform',
  ],
})
