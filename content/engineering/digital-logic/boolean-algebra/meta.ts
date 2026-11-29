import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Boolean (Switching) Algebra',
  summary: 'Boolean functions, truth tables, the axioms and theorems of switching algebra and canonical forms.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/digital-logic/number-representation', 'math/foundations/propositional-logic'],
  tags: ['Boolean algebra', 'truth table', 'De Morgan', 'canonical form', 'logic gate'],
  outline: [
    'Boolean functions and truth tables',
    'Axioms and theorems; De Morgan',
    'Sum-of-products and product-of-sums canonical forms',
  ],
})
