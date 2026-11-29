import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sinusoidal Steady State and Phasors',
  summary: 'Phasors (Steinmetz transform), impedance, the symbolic method, resonance and anti-resonance.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/circuit-theory/network-analysis', 'math/complex-analysis/complex-numbers'],
  tags: ['phasor', 'impedance', 'resonance', 'AC circuit'],
  outline: [
    'Sinusoids and phasors',
    'Impedance and the symbolic method',
    'Resonance and anti-resonance; frequency response of RLC filters',
  ],
})
