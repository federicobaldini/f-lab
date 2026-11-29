import { defineModule } from '@/registry/types'

export default defineModule({
  title: "Improper Integrals",
  summary:
    "Integrals over unbounded intervals or of unbounded functions. Convergence tests and the real Gamma function.",
  level: 'undergraduate',
  status: 'published',
  order: 11,
  prerequisites: ['math/real-analysis/riemann-integral', 'math/real-analysis/series'],
  tags: ['improper integral', 'absolute convergence', 'conditional convergence', 'comparison test', 'Dirichlet test', 'Abel test', 'Gamma function', 'Bohr–Mollerup', 'log-convexity'],
  references: [
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 8', year: 1976 },
    { authors: 'E. Artin', title: 'The Gamma Function', note: 'transl. M. Butler, Holt, Rinehart and Winston', year: 1964 },
  ],
})
