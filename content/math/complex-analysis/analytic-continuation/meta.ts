import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Analytic Continuation and Riemann Surfaces",
  summary:
    "Continuation along paths, the monodromy theorem, and the Riemann surfaces of log and √z as the natural domains of multivalued functions.",
  level: 'graduate',
  status: 'planned',
  order: 14,
  prerequisites: ['math/complex-analysis/power-series', 'math/complex-analysis/laurent-series-and-singularities'],
  tags: ['complex analysis'],
  outline: [
    "Function elements and continuation along curves; uniqueness",
    "Monodromy theorem",
    "Riemann surfaces of log z, z^{1/n}, √((z−a)(z−b)); branch points",
    "Natural boundaries (lacunary series)",
    "Visual: continuing a power series disc by disc around a branch point",
  ],
})
