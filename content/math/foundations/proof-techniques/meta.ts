import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Proof Techniques',
  summary: 'Direct proof, contraposition, contradiction, cases and construction, each on a short example.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/foundations/propositional-logic'],
  tags: ['proof', 'contradiction', 'contraposition', 'counterexample'],
  outline: [
    'Direct, contrapositive and by contradiction (√2 irrational)',
    'Existence proofs: constructive and non-constructive',
    'Counterexamples and how hypotheses fail',
  ],
})
