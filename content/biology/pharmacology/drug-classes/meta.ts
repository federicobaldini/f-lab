import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Major Drug Classes',
  summary: 'Autonomic drugs, NSAIDs, psychoactive drugs, anticoagulants, antibiotics, antivirals and anticancer agents.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['biology/pharmacology/pharmacodynamics', 'biology/microbiology/antibiotics-and-resistance'],
  tags: ['NSAID', 'antidepressant', 'anticoagulant', 'chemotherapy', 'antiviral'],
  outline: [
    'Autonomic and anti-inflammatory drugs',
    'Psychoactive drugs',
    'Antimicrobial and anticancer chemotherapy; resistance',
  ],
})
