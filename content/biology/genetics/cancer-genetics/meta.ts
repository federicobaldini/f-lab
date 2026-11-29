import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cancer Genetics',
  summary: 'Oncogenes, tumour suppressors, mutator genes and the multistep origin of cancer.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['biology/genetics/mutation', 'biology/cell-biology/cell-cycle'],
  tags: ['oncogene', 'tumour suppressor', 'cancer', 'two-hit hypothesis'],
  outline: [
    'Oncogenes and tumour suppressors; two-hit hypothesis',
    'Mutator genes and genome instability',
  ],
})
