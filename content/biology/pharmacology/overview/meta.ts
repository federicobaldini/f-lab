import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Pharmacology: An Overview',
  summary: 'How a drug’s concentration over time and its receptor binding together decide its effect.',
  level: 'introductory',
  status: 'planned',
  order: 0,
  prerequisites: [],
  tags: ['pharmacology', 'drug', 'pharmacokinetics', 'pharmacodynamics'],
  outline: [
    'Central question: what a drug does to the body and what the body does to a drug',
    'History: from herbal remedies to receptor theory and clinical trials',
    'Map of the subject',
  ],
})
