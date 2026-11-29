import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Adaptive Immunity',
  summary: 'Lymphocytes, antigens and antibodies, MHC and antigen presentation, clonal selection and memory.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/immunology-and-pathology/innate-immunity', 'biology/molecular-biology/genome-organisation'],
  tags: ['adaptive immunity', 'antibody', 'MHC', 'T cell', 'B cell', 'clonal selection'],
  outline: [
    'Antibodies and V(D)J recombination',
    'MHC and antigen presentation; T cells',
    'Clonal selection and memory; vaccines',
  ],
})
