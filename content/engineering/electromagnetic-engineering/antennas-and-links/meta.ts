import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Antennas and Radio Links',
  summary: 'Radiation pattern, directivity, gain, effective area, the Friis equation and link budgets; monopoles, loops and patches.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['engineering/electromagnetic-engineering/radiation'],
  tags: ['antenna gain', 'directivity', 'Friis equation', 'link budget', 'patch antenna'],
  outline: [
    'Pattern, directivity, gain, efficiency',
    'Effective area; Friis; link budget',
    'Monopoles, loops, patch antennas',
  ],
})
