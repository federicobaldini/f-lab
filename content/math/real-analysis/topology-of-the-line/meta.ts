import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Topology of the Real Line",
  summary:
    "Open, closed, compact and connected subsets of ℝ, the vocabulary that the theorems on continuous functions are stated in.",
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/real-analysis/sequences'],
  tags: ['real analysis'],
  outline: [
    "Open and closed sets; interior, closure, limit points; characterisation by sequences",
    "Compactness: Heine–Borel, sequential compactness, the finite subcover property",
    "Connectedness: the connected subsets of ℝ are exactly the intervals",
    "The Cantor set: compact, perfect, totally disconnected, uncountable, of measure zero",
    "Visual: building the Cantor set and following a point through its ternary expansion",
  ],
})
