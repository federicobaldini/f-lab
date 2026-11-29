import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Transmission Lines',
  summary: 'Telegrapher’s equations, characteristic impedance, reflection coefficient, standing waves and transients.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/electromagnetic-engineering/phasor-maxwell', 'engineering/circuit-theory/sinusoidal-steady-state'],
  tags: ['transmission line', 'characteristic impedance', 'reflection coefficient', 'standing wave ratio', 'telegrapher equations'],
  outline: [
    'Telegrapher’s equations; lossless and lossy lines',
    'Reflection; VSWR; input impedance',
    'Transients and lattice diagrams',
  ],
})
