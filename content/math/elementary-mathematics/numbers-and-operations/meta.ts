import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Numbers and the Four Operations',
  summary:
    'Natural numbers and integers with addition, subtraction, multiplication and division: the commutative, associative and distributive laws, order of operations, and why division by zero is undefined.',
  level: 'introductory',
  status: 'planned',
  order: 1,
  prerequisites: [],
  tags: ['natural numbers', 'integers', 'four operations', 'distributive law', 'order of operations'],
  outline: [
    'ℕ and ℤ on the number line; addition as translation, multiplication as scaling',
    'Commutative, associative and distributive laws; neutral and opposite elements',
    'Subtraction and division as inverse operations; why a ÷ 0 has no value',
    'Order of operations and brackets; mental arithmetic as applied distributivity',
    'Rule of signs derived from the distributive law',
    'Euclidean division, divisibility, gcd and lcm (pointer to number theory)',
  ],
})
