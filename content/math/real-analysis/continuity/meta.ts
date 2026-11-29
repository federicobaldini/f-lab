import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Limits of Functions and Continuity",
  summary:
    "Continuity through ε–δ and through sequences. The intermediate and extreme value theorems, uniform continuity, and how badly discontinuous a function can be.",
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['math/real-analysis/topology-of-the-line'],
  tags: ['real analysis'],
  outline: [
    "ε–δ limits and the sequential criterion",
    "Intermediate value theorem (via completeness) and extreme value theorem (via compactness)",
    "Uniform continuity; Heine–Cantor theorem; Lipschitz and Hölder functions",
    "Classification of discontinuities; monotone functions have countably many discontinuities",
    "Thomae’s function: continuous exactly at the irrationals; no function is continuous exactly at the rationals (Baire)",
    "Visual: the ε–δ game, where the reader chooses ε and the figure finds a δ or shows that none exists",
  ],
})
