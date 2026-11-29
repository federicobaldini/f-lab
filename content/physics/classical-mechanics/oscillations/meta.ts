import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Oscillations',
  summary: 'The harmonic, damped and forced oscillator, resonance and the pendulum.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/classical-mechanics/forces-and-friction', 'math/differential-equations/constant-coefficients'],
  tags: ['harmonic oscillator', 'damping', 'resonance', 'pendulum'],
  outline: [
    'Simple harmonic motion; pendulum for small oscillations',
    'Under-, over- and critically damped motion',
    'Forced oscillator; transient and steady state; resonance curve',
  ],
})
