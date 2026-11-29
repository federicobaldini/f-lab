import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Errors and Exceptions',
  summary: 'Preventing and handling errors: assertions, exceptions and their cost.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['engineering/programming/object-oriented-programming'],
  tags: ['exception', 'error handling', 'assertion'],
  outline: [
    'Error codes vs exceptions',
    'Throwing, catching, exception safety',
  ],
})
