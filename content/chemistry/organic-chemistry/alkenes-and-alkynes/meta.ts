import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Alkenes and Alkynes',
  summary: 'Electrophilic addition and Markovnikov’s rule, carbocation rearrangements, hydroboration, hydrogenation, epoxidation, ozonolysis, conjugated dienes and alkyne chemistry.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['chemistry/organic-chemistry/reaction-mechanisms', 'chemistry/organic-chemistry/stereochemistry'],
  tags: ['alkene', 'electrophilic addition', 'Markovnikov rule', 'carbocation', 'alkyne'],
  outline: [
    'Electrophilic addition; carbocations and rearrangements',
    'Hydroboration, hydrogenation, epoxidation, dihydroxylation, ozonolysis',
    'Conjugated dienes: 1,2 vs 1,4; alkynes, tautomerism, acetylides',
  ],
})
