import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Biot–Savart and Ampère',
  summary: 'Fields of currents, Ampère’s law, solenoids, ∇·B = 0 and the vector potential.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['physics/electromagnetism/magnetic-force', 'math/multivariable-calculus/integral-theorems'],
  tags: ['Biot-Savart law', 'Ampère law', 'vector potential', 'solenoid'],
  outline: [
    'Biot–Savart law; wire and loop',
    'Ampère’s law; solenoid and toroid',
    'No magnetic monopoles; vector potential',
  ],
})
