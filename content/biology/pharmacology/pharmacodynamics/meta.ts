import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Pharmacodynamics',
  summary: 'Receptors, dose–response curves, agonists and antagonists, efficacy and potency, tolerance.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['biology/cell-biology/cell-signalling'],
  tags: ['pharmacodynamics', 'dose-response', 'agonist', 'antagonist', 'EC50'],
  outline: [
    'Receptor occupancy; Hill curves',
    'Agonists, partial agonists, antagonists',
    'Therapeutic index; tolerance; interactions',
  ],
})
