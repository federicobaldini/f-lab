import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Aluminium Alloys',
  summary: 'Alloying elements, designation, precipitation heat treatment and applications.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['engineering/materials-engineering/dislocations-and-strengthening', 'engineering/materials-engineering/solidification'],
  tags: ['aluminium alloy', 'age hardening', 'precipitation'],
  outline: [
    'Alloy series and designation',
    'Solution treatment and ageing',
    'Applications',
  ],
})
