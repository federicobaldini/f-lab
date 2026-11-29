import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Dimensioning',
  summary: 'Standards, dimensioning systems, functional vs manufacturing dimensioning and tolerance chains.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/technical-drawing/orthographic-projection'],
  tags: ['dimensioning', 'tolerance chain', 'Renard numbers', 'drawing standards'],
  outline: [
    'Conventions and systems (series, parallel, coordinate)',
    'Functional vs manufacturing dimensioning',
    'Tolerance chains',
  ],
})
