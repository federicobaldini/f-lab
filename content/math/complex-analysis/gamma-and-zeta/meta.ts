import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Gamma and Zeta Functions',
  summary:
    'Γ and ζ as meromorphic functions on ℂ: continuation, reflection and duplication, Bohr–Mollerup and Stirling, the Euler product and the functional equation, non-vanishing on Re s = 1, and the prime number theorem along Newman’s route.',
  level: 'research',
  status: 'published',
  order: 16,
  prerequisites: ['math/complex-analysis/entire-functions', 'math/complex-analysis/analytic-continuation'],
  tags: ['Gamma function', 'Bohr–Mollerup', 'duplication formula', 'Stirling series', 'asymptotic series', 'Riemann zeta function', 'Euler product', 'functional equation', 'theta function', 'critical strip', 'Riemann hypothesis', 'prime number theorem', 'Newman’s proof'],
  references: [
    { authors: 'E. M. Stein, R. Shakarchi', title: 'Complex Analysis', note: 'Princeton Lectures in Analysis II, Princeton University Press', year: 2003 },
    { authors: 'E. C. Titchmarsh', title: 'The Theory of the Riemann Zeta-Function', note: '2nd ed., revised by D. R. Heath-Brown, Clarendon Press, Oxford', year: 1986 },
    { authors: 'D. J. Newman', title: 'Simple analytic proof of the prime number theorem', note: 'American Mathematical Monthly 87(9), 693–696', year: 1980 },
    { authors: 'D. Zagier', title: 'Newman’s short proof of the prime number theorem', note: 'American Mathematical Monthly 104(8), 705–708', year: 1997 },
  ],
})
