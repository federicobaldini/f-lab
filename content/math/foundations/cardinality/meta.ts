import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cardinality',
  summary: 'Countable and uncountable sets: ℚ is countable, ℝ is not, and the power set of any set is strictly larger (Cantor).',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/foundations/sets-functions-relations', 'math/foundations/induction'],
  tags: ['cardinality', 'countable', 'Cantor', 'diagonal argument', 'Schröder–Bernstein'],
  outline: [
    'Equinumerosity; finite, countable and uncountable sets',
    'ℚ and ℕ×ℕ are countable; Cantor’s diagonal argument',
    'Cantor’s theorem on the power set; Schröder–Bernstein',
  ],
})
