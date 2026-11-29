import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Limits and Continuity in Several Variables',
  summary: 'Limits of maps ℝⁿ → ℝᵐ, why limits along lines are not enough, and the Weierstrass theorem on compact sets.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/multivariable-calculus/metric-spaces', 'math/real-analysis/continuity'],
  tags: ['limit', 'continuity', 'several variables', 'Weierstrass'],
  outline: [
    'Limits and continuity; polar coordinates; counterexamples along curves',
    'Weierstrass and intermediate value theorems in ℝⁿ',
  ],
})
