import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Constant-Coefficient Equations',
  summary: 'Characteristic polynomial, complex roots and oscillations, resonance and the method of undetermined coefficients.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['math/differential-equations/linear-equations', 'math/real-analysis/elementary-functions'],
  tags: ['characteristic equation', 'undetermined coefficients', 'resonance', 'harmonic oscillator'],
  outline: [
    'Characteristic polynomial; real, complex and repeated roots',
    'Undetermined coefficients for exp, polynomial and trigonometric forcing',
    'Damped and forced oscillator; resonance',
  ],
})
