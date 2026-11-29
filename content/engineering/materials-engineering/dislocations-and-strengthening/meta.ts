import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Dislocations and Strengthening',
  summary: 'Plastic deformation by dislocations, and strengthening by alloying, work hardening, grain refinement and precipitation.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/materials-engineering/mechanical-testing', 'physics/condensed-matter/defects-and-mechanical-properties'],
  tags: ['dislocation', 'work hardening', 'Hall-Petch', 'precipitation hardening'],
  outline: [
    'Slip and dislocations',
    'Solid solution and work hardening',
    'Grain refinement (Hall–Petch); precipitation',
  ],
})
