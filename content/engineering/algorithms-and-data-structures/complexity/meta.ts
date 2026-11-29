import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Algorithm Analysis',
  summary: 'Asymptotic notation, worst- and average-case cost, and recurrences for recursive algorithms.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/foundations/induction'],
  tags: ['complexity', 'big O', 'recurrence', 'asymptotic analysis'],
  outline: [
    'O, Ω, Θ notation',
    'Iteration vs recursion; recurrences',
    'Master theorem (statement)',
  ],
})
