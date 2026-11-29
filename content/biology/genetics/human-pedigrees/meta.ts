import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Human Pedigree Analysis',
  summary: 'Reading pedigrees for autosomal and X-linked, dominant and recessive traits.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['biology/genetics/chromosome-theory', 'biology/genetics/extensions-of-mendel'],
  tags: ['pedigree', 'autosomal recessive', 'X-linked', 'human genetics'],
  outline: [
    'Pedigree symbols and patterns',
    'Risk calculations',
  ],
})
