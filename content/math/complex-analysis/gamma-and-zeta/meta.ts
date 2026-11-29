import { defineModule } from '@/registry/types'

export default defineModule({
  title: "The Gamma and Zeta Functions",
  summary:
    "Γ and ζ as meromorphic functions on ℂ: continuation, functional equations, and the analytic facts behind the prime number theorem.",
  level: 'research',
  status: 'planned',
  order: 16,
  prerequisites: ['math/complex-analysis/entire-functions', 'math/complex-analysis/analytic-continuation'],
  tags: ['complex analysis'],
  outline: [
    "Γ: Euler integral, continuation, reflection and duplication formulas, Stirling asymptotics",
    "Bohr–Mollerup theorem",
    "ζ: Euler product, continuation, functional equation, trivial zeros",
    "Non-vanishing on Re s = 1 and the prime number theorem (Newman’s proof)",
    "Visual: phase portrait of ζ along the critical strip",
  ],
})
