import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Functions of a Complex Variable',
  summary:
    'How to see a function ℂ → ℂ whose graph lives in ℝ⁴: phase portraits, modulus bands and level grids. Covers limits, continuity, exp and log, branches, and how zeros, poles and essential singularities appear in a picture.',
  level: 'undergraduate',
  status: 'published',
  order: 2,
  prerequisites: ['math/complex-analysis/complex-numbers', 'math/real-analysis/continuity'],
  tags: ['domain coloring', 'phase portrait', 'exponential', 'logarithm', 'branch cut', 'zeros', 'poles', 'essential singularity'],
  references: [
    { authors: 'E. Wegert', title: 'Visual Complex Functions: An Introduction with Phase Portraits', note: 'Birkhäuser', year: 2012 },
    { authors: 'E. Wegert, G. Semmler', title: 'Phase Plots of Complex Functions: a Journey in Illustration', note: 'Notices of the AMS 58(6), 768–780', year: 2011 },
    { authors: 'J. B. Conway', title: 'Functions of One Complex Variable I', note: '2nd ed., Springer GTM 11, Ch. III', year: 1978 },
  ],
})
