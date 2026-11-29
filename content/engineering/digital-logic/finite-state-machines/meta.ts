import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Finite-State Machines',
  summary: 'Mealy and Moore machines, state graphs and flow tables, and classification of digital machines.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['engineering/digital-logic/combinational-networks'],
  tags: ['finite-state machine', 'Mealy machine', 'Moore machine', 'state diagram'],
  outline: [
    'Combinational vs sequential behaviour',
    'Mealy and Moore models; state graphs and flow tables',
    'State minimisation',
  ],
})
