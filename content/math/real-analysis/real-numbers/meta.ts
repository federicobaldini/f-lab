import { defineModule } from '@/registry/types'

export default defineModule({
  title: "The Real Numbers",
  summary:
    "ℝ is the unique complete ordered field. Completeness, the existence of suprema, is the single axiom behind every existence theorem of analysis.",
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: [],
  tags: ['real analysis'],
  outline: [
    "Ordered fields; the gaps in ℚ",
    "Supremum, infimum and the completeness axiom",
    "Archimedean property, density of ℚ, existence of roots",
    "Nested intervals and the equivalent forms of completeness",
    "Uncountability of ℝ",
    "Visual: suprema of sets and bisection toward √2",
  ],
})
