import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Generic Programming',
  summary: 'Generics and templates, containers and algorithms of the standard libraries.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['engineering/programming/object-oriented-programming'],
  tags: ['generics', 'templates', 'containers', 'standard library'],
  outline: [
    'Java generics and C++ templates',
    'Containers and algorithms (STL, Java collections)',
  ],
})
