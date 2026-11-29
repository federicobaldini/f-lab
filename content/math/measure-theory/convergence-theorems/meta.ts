import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Convergence Theorems',
  summary: 'Monotone convergence, Fatou’s lemma and dominated convergence, with the counterexamples that show each hypothesis is needed.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['math/measure-theory/lebesgue-integral'],
  tags: ['monotone convergence', 'dominated convergence', 'Fatou lemma'],
  outline: [
    'Monotone convergence; Fatou’s lemma',
    'Dominated convergence; counterexamples (escaping bumps)',
    'Differentiating under the integral sign',
  ],
})
