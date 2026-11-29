import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Object-Oriented Programming',
  summary: 'Classes and instances, encapsulation, composition, inheritance, interfaces and dynamic polymorphism.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/programming/memory-model', 'engineering/programming/paradigms'],
  tags: ['object-oriented programming', 'class', 'inheritance', 'polymorphism', 'interface', 'encapsulation'],
  outline: [
    'Classes, instances, constructors and destructors; encapsulation',
    'Composition and inheritance; abstract classes and interfaces',
    'Dynamic polymorphism; virtual dispatch',
  ],
})
