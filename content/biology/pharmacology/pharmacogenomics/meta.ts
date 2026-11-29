import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Pharmacogenomics',
  summary: 'Genetic variation in drug metabolism and targets, and personalised therapy.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/pharmacology/pharmacokinetics', 'biology/genetics/population-genetics'],
  tags: ['pharmacogenomics', 'polymorphism', 'CYP450', 'personalised medicine'],
  outline: [
    'Metabolic polymorphisms',
    'Receptor polymorphisms; personalised therapy',
  ],
})
