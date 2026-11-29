import { defineModule } from '@/registry/types'

export default defineModule({
  title: "The Riemann Integral",
  summary:
    "Integration by upper and lower Darboux sums, which functions are integrable, and the fundamental theorem of calculus in its sharp forms.",
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['math/real-analysis/continuity'],
  tags: ['real analysis'],
  outline: [
    "Partitions, Darboux sums, the Riemann–Darboux integral",
    "Integrability of continuous and monotone functions; Riemann’s criterion",
    "Lebesgue’s criterion (bounded, continuous almost everywhere), statement and examples",
    "Fundamental theorem of calculus, both parts, with minimal hypotheses",
    "The integral test for series (completing the Series module)",
    "Visual: upper and lower sums under refinement, for Thomae’s function too",
  ],
})
