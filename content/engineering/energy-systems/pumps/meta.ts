import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Pumps',
  summary: 'Centrifugal and axial pumps, characteristic curves, cavitation and NPSH, and positive-displacement pumps.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/energy-systems/turbomachinery-principles', 'engineering/fluid-mechanics/pipe-networks-and-pumps'],
  tags: ['centrifugal pump', 'NPSH', 'cavitation', 'positive displacement pump'],
  outline: [
    'Centrifugal pump curves; priming',
    'Cavitation and NPSH',
    'Reciprocating, gear, vane, screw pumps',
  ],
})
