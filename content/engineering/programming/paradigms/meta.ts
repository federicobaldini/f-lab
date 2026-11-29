import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Programming Paradigms',
  summary: 'Imperative, functional, logic and object-oriented languages and what each makes easy.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/programming/control-flow-and-functions'],
  tags: ['programming paradigm', 'functional programming', 'logic programming', 'imperative programming'],
  outline: [
    'Imperative and procedural',
    'Functional',
    'Logic and object-oriented',
  ],
})
