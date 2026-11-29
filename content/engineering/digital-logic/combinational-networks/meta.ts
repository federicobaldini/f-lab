import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Combinational Networks and Minimisation',
  summary: 'Synthesis and analysis of combinational networks, Karnaugh maps and minimal expressions, hazards in real networks.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['engineering/digital-logic/boolean-algebra'],
  tags: ['combinational logic', 'Karnaugh map', 'minimisation', 'hazard'],
  outline: [
    'Analysis and synthesis',
    'Karnaugh maps; minimal forms',
    'Transients and hazards in real networks',
  ],
})
