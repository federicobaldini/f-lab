import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Static Design',
  summary: 'Failure modes, static strength criteria and safety factors.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/machine-design/loads-and-stress-concentration', 'engineering/structural-mechanics/stress-and-failure'],
  tags: ['safety factor', 'static failure', 'ductile and brittle failure'],
  outline: [
    'Ductile and brittle failure',
    'Criteria and safety factors',
  ],
})
