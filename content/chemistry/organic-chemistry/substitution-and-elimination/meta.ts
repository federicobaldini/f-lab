import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Nucleophilic Substitution and Elimination',
  summary: 'SN1, SN2, E1 and E2: mechanisms, stereochemistry, leaving groups and the competition between them.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['chemistry/organic-chemistry/reaction-mechanisms', 'chemistry/organic-chemistry/stereochemistry'],
  tags: ['SN2', 'SN1', 'E2', 'elimination', 'leaving group'],
  outline: [
    'SN2: inversion; SN1: carbocations',
    'E1 and E2; Zaitsev',
    'Substitution vs elimination',
  ],
})
