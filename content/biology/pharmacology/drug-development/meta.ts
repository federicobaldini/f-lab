import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Drugs, Placebos and Clinical Trials',
  summary: 'What a drug is, the placebo effect, generics, and the phases and design of clinical trials.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['math/statistics/hypothesis-testing'],
  tags: ['clinical trial', 'placebo', 'drug development', 'randomised controlled trial'],
  outline: [
    'Placebo and blinding',
    'Trial phases; randomisation',
    'Generic drugs and bioequivalence',
  ],
})
