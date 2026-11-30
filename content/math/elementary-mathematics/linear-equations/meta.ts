import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Linear Equations',
  summary:
    'What solving an equation means: the two equivalence principles, solving first-degree equations including fractional ones, determinate, impossible and indeterminate cases, and word problems.',
  level: 'introductory',
  status: 'planned',
  order: 6,
  prerequisites: ['math/elementary-mathematics/algebraic-expressions'],
  tags: ['equation', 'linear equation', 'equivalence principles', 'solution set'],
  outline: [
    'Equations as questions; solution set; equivalent equations',
    'The additive and multiplicative equivalence principles and why multiplying by 0 is forbidden',
    'ax = b: one, none or infinitely many solutions',
    'Fractional equations: domain conditions and spurious solutions',
    'Literal equations and formulas; setting up word problems',
  ],
})
