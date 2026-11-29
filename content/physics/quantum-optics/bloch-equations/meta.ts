import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Two-Level Atom and the Bloch Equations',
  summary: 'Rotating-wave approximation, Rabi oscillations, the Bloch vector and Ramsey interferometry.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/quantum-optics/einstein-coefficients', 'physics/quantum-mechanics/two-state-systems'],
  tags: ['Bloch equations', 'Rabi oscillations', 'rotating-wave approximation', 'Ramsey method'],
  outline: [
    'Rotating-wave approximation',
    'Rabi oscillations; Bloch sphere',
    'Optical Bloch equations with damping; Ramsey method',
  ],
})
